import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { NAKSHATRA_SEGMENTS } from './bodies';
import type { Vector } from './geometry';
import { requireImage, type ImageMap } from './images';
import { ASSETS } from './shared';
import type { Scene, SceneFrame } from './types';

const EARTH_AXIAL_TILT = THREE.MathUtils.degToRad(23.44);

interface Motion {
  sun: Vector;
  earth: Vector;
  moon: Vector;
  earthSpin: number;
  speed: number;
  frame(): SceneFrame;
  advance(): void;
}

export function createThreeScene(
  images: ImageMap,
  motion: Motion,
  sunRadius: number,
  orbits: readonly { radius: number; center(): Vector; body?: 'moon'; inclination?: number }[],
  options?: {
    earthRadius?: number;
    moonRadius?: number;
    starField?: { radius: number; spin(): number };
    planets?: readonly { asset: string; radius: number; position(): Vector }[];
  },
): Scene {
  let renderer: THREE.WebGLRenderer | undefined;
  let controls: OrbitControls | undefined;
  let disposeGraphics: (() => void) | undefined;
  let draw: (() => void) | undefined;
  let updateBodies: ((frame: SceneFrame) => void) | undefined;

  function initialize(canvas: HTMLCanvasElement) {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(canvas.width, canvas.height, false);
    const world = new THREE.Scene();
    const defaultAspect = canvas.width / canvas.height;
    const defaultFov = 42;
    const camera = new THREE.PerspectiveCamera(defaultFov, defaultAspect, 0.1, 100);
    camera.position.set(6, 8, 12);

    controls = new OrbitControls(camera, canvas);
    controls.enablePan = false;
    controls.minDistance = 5;
    controls.maxDistance = 24;
    controls.listenToKeyEvents(canvas);

    const texture = (path: string) => {
      const result = new THREE.Texture(requireImage(images, path));
      result.colorSpace = THREE.SRGBColorSpace;
      result.needsUpdate = true;
      return result;
    };
    const background = texture(ASSETS.background);
    const sunTexture = texture(ASSETS.sun);
    const earthTexture = texture(ASSETS.earth);
    const moonTexture = texture(ASSETS.moon);
    world.background = background;

    const sphere = new THREE.SphereGeometry(1, 48, 32);
    const sunMaterial = new THREE.MeshBasicMaterial({ map: sunTexture, color: 0xffc15c });
    const earthMaterial = new THREE.MeshStandardMaterial({ map: earthTexture, roughness: 1 });
    const moonMaterial = new THREE.MeshStandardMaterial({ map: moonTexture, roughness: 1 });
    const sun = new THREE.Mesh(sphere, sunMaterial);
    const earth = new THREE.Mesh(sphere, earthMaterial);
    const moon = new THREE.Mesh(sphere, moonMaterial);
    earth.name = 'earth-globe';
    moon.name = 'moon-globe';
    sun.scale.setScalar(sunRadius);
    const earthRadius = options?.earthRadius ?? 0.4;
    earth.scale.setScalar(earthRadius);
    moon.scale.setScalar(options?.moonRadius ?? 0.3);
    const earthAxisGeometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, -earthRadius * 1.3, 0),
      new THREE.Vector3(0, earthRadius * 1.3, 0),
    ]);
    const earthAxisMaterial = new THREE.LineBasicMaterial({ color: 0xd7e9ff });
    const earthAxis = new THREE.Group();
    earthAxis.name = 'earth-axis';
    earthAxis.rotation.z = EARTH_AXIAL_TILT;
    earthAxis.add(earth, new THREE.Line(earthAxisGeometry, earthAxisMaterial));
    world.add(sun, earthAxis, moon, new THREE.AmbientLight(0xffffff, 0.35));
    const sunlight = new THREE.PointLight(0xffffff, 45, 0, 2);
    world.add(sunlight);

    const orbitMaterial = new THREE.LineBasicMaterial({ color: 0x9caec6 });
    const orbit = (radius: number) => {
      const points = Array.from({ length: 128 }, (_, i) => {
        const angle = i * Math.PI * 2 / 128;
        return new THREE.Vector3(radius * Math.cos(angle), 0, radius * Math.sin(angle));
      });
      return new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), orbitMaterial);
    };
    const orbitLines = orbits.map(({ radius, center, body, inclination = 0 }) => {
      const line = orbit(radius);
      line.rotation.x = THREE.MathUtils.degToRad(inclination);
      if (body === 'moon') line.name = 'moon-orbit';
      return { line, center };
    });
    world.add(...orbitLines.map(({ line }) => line));

    const planets = (options?.planets ?? []).map((planet) => {
      const planetTexture = texture(planet.asset);
      const material = new THREE.MeshStandardMaterial({ map: planetTexture, roughness: 1 });
      const mesh = new THREE.Mesh(sphere, material);
      mesh.scale.setScalar(planet.radius);
      world.add(mesh);
      return { mesh, material, texture: planetTexture, position: planet.position };
    });

    let starField: THREE.Group | undefined;
    let highlightedSegment: THREE.Group | undefined;
    let disposeStarField: (() => void) | undefined;
    if (options?.starField) {
      const { radius } = options.starField;
      const starTexture = texture(ASSETS.nakshatra);
      const starGeometry = new THREE.PlaneGeometry(radius * 2, radius * 2);
      const starMaterial = new THREE.MeshBasicMaterial({
        map: starTexture,
        side: THREE.DoubleSide,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const wheel = new THREE.Mesh(starGeometry, starMaterial);
      wheel.rotation.x = -Math.PI / 2;
      const segments = new THREE.BufferGeometry().setFromPoints(
        Array.from({ length: NAKSHATRA_SEGMENTS }, (_, i) => {
          const angle = i * Math.PI * 2 / NAKSHATRA_SEGMENTS;
          return [new THREE.Vector3(0, 0, 0), new THREE.Vector3(radius * Math.cos(angle), 0, radius * Math.sin(angle))];
        }).flat(),
      );
      const segmentMaterial = new THREE.LineBasicMaterial({ color: 0xffa500, transparent: true, opacity: 0.35 });
      const sectorAngle = 2 * Math.PI / NAKSHATRA_SEGMENTS;
      const innerRadius = radius * 0.67;
      const outerRadius = radius * 0.98;
      const highlightGeometry = new THREE.RingGeometry(innerRadius, outerRadius, 24, 1, 0, sectorAngle);
      const highlightMaterial = new THREE.MeshBasicMaterial({
        color: 0xffc42b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4,
        depthWrite: false,
      });
      const highlight = new THREE.Mesh(highlightGeometry, highlightMaterial);
      highlight.renderOrder = 1;
      const edgePoints = Array.from({ length: 25 }, (_, i) => sectorAngle * i / 24);
      const outlineGeometry = new THREE.BufferGeometry().setFromPoints([
        ...edgePoints.map((angle) => new THREE.Vector3(outerRadius * Math.cos(angle), outerRadius * Math.sin(angle), 0)),
        ...edgePoints.reverse().map((angle) => new THREE.Vector3(innerRadius * Math.cos(angle), innerRadius * Math.sin(angle), 0)),
      ]);
      const outlineMaterial = new THREE.LineBasicMaterial({ color: 0xffe680 });
      const outline = new THREE.LineLoop(outlineGeometry, outlineMaterial);
      outline.renderOrder = 2;
      highlightedSegment = new THREE.Group();
      highlightedSegment.name = 'nakshatra-highlight';
      highlightedSegment.add(highlight, outline);
      const highlightPlane = new THREE.Group();
      highlightPlane.rotation.x = -Math.PI / 2;
      highlightPlane.position.y = 0.005;
      highlightPlane.add(highlightedSegment);
      starField = new THREE.Group();
      starField.position.y = -0.01;
      starField.add(wheel, new THREE.LineSegments(segments, segmentMaterial), highlightPlane);
      world.add(starField);
      disposeStarField = () => {
        starTexture.dispose();
        starGeometry.dispose();
        starMaterial.dispose();
        segments.dispose();
        segmentMaterial.dispose();
        highlightGeometry.dispose();
        highlightMaterial.dispose();
        outlineGeometry.dispose();
        outlineMaterial.dispose();
      };
    }

    const triangleGeometry = new THREE.BufferGeometry();
    const trianglePositions = new THREE.Float32BufferAttribute(new Float32Array(9), 3);
    triangleGeometry.setAttribute('position', trianglePositions);
    const triangleMaterial = new THREE.LineBasicMaterial({ color: 0xffdf55 });
    world.add(new THREE.LineLoop(triangleGeometry, triangleMaterial));

    updateBodies = (frame) => {
      sun.position.set(motion.sun.x, 0, motion.sun.y);
      sunlight.position.copy(sun.position);
      earthAxis.position.set(motion.earth.x, 0, motion.earth.y);
      const moonOrbitRotation = orbitLines.find(({ line }) => line.name === 'moon-orbit')?.line.rotation;
      moon.position
        .set(motion.moon.x - motion.earth.x, 0, motion.moon.y - motion.earth.y)
        .applyEuler(moonOrbitRotation ?? new THREE.Euler())
        .add(new THREE.Vector3(motion.earth.x, 0, motion.earth.y));
      orbitLines.forEach(({ line, center }) => {
        const point = center();
        line.position.set(point.x, 0, point.y);
      });
      planets.forEach(({ mesh, position }) => {
        const point = position();
        mesh.position.set(point.x, 0, point.y);
      });
      if (starField && options?.starField && highlightedSegment) {
        if (!frame.nakshatra) throw new Error('Cannot highlight the star wheel without a nakshatra.');
        starField.rotation.y = -THREE.MathUtils.degToRad(options.starField.spin());
        highlightedSegment.rotation.z = (frame.nakshatra.number - 1) * 2 * Math.PI / NAKSHATRA_SEGMENTS;
      }
      earth.rotation.y = -THREE.MathUtils.degToRad(motion.earthSpin);
      trianglePositions.setXYZ(0, sun.position.x, 0, sun.position.z);
      trianglePositions.setXYZ(1, earth.position.x, 0, earth.position.z);
      trianglePositions.setXYZ(2, moon.position.x, 0, moon.position.z);
      trianglePositions.needsUpdate = true;
      triangleGeometry.computeBoundingSphere();
    };
    draw = () => renderer?.render(world, camera);
    controls.addEventListener('change', draw);
    controls.update();

    const resizeObserver = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!renderer || width === 0 || height === 0 || (canvas.width === width && canvas.height === height)) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(
        Math.tan(THREE.MathUtils.degToRad(defaultFov) / 2) * Math.max(1, defaultAspect / camera.aspect),
      ));
      camera.updateProjectionMatrix();
      draw?.();
    });
    resizeObserver.observe(canvas);

    disposeGraphics = () => {
      resizeObserver.disconnect();
      controls?.dispose();
      disposeStarField?.();
      planets.forEach(({ material, texture: planetTexture }) => {
        material.dispose();
        planetTexture.dispose();
      });
      sphere.dispose();
      earthAxisGeometry.dispose();
      earthAxisMaterial.dispose();
      orbitLines.forEach(({ line }) => line.geometry.dispose());
      triangleGeometry.dispose();
      orbitMaterial.dispose();
      triangleMaterial.dispose();
      sunMaterial.dispose();
      earthMaterial.dispose();
      moonMaterial.dispose();
      background.dispose();
      sunTexture.dispose();
      earthTexture.dispose();
      moonTexture.dispose();
      renderer?.dispose();
    };
  }

  return {
    setSpeed(speed) {
      motion.speed = speed;
    },
    renderCanvas(canvas) {
      if (!renderer) initialize(canvas);
      const frame = motion.frame();
      updateBodies?.(frame);
      draw?.();
      motion.advance();
      return frame;
    },
    dispose() {
      disposeGraphics?.();
    },
  };
}
