import { drawImageCentered, drawLine } from './draw';
import { angleBetween, Point, rotatePoint } from './geometry';

export interface BodyOptions {
  radius: number;
  center: Point;
  /** Point this body orbits; shared by reference with the parent body's center. */
  pivot: Point;
  image: HTMLImageElement;
}

export class CelestialBody {
  readonly radius: number;
  readonly center: Point;
  readonly pivot: Point;
  readonly image: HTMLImageElement;
  /** Degrees per tick; positive is clockwise on screen. */
  angularVelocity = 0;
  /** Bodies carried along when this body moves (e.g. Moon with Earth). */
  satellites: CelestialBody[] = [];

  constructor({ radius, center, pivot, image }: BodyOptions) {
    this.radius = radius;
    this.center = center;
    this.pivot = pivot;
    this.image = image;
  }

  draw(ctx: CanvasRenderingContext2D): void {
    this.drawOrbit(ctx);
    this.drawBody(ctx);
  }

  protected drawOrbit(ctx: CanvasRenderingContext2D): void {
    const d = Math.hypot(this.pivot.x - this.center.x, this.pivot.y - this.center.y);
    if (d <= 0) return;
    ctx.beginPath();
    ctx.arc(this.pivot.x, this.pivot.y, d, 0, 2 * Math.PI);
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#aaa';
    ctx.stroke();
  }

  protected drawBody(ctx: CanvasRenderingContext2D): void {
    drawImageCentered(ctx, this.image, this.center, this.radius);
  }

  revolve(): void {
    const before = this.center.clone();
    rotatePoint(this.center, this.pivot, this.angularVelocity);
    const delta = { x: this.center.x - before.x, y: this.center.y - before.y };
    this.satellites.forEach((s) => s.center.move(delta));
  }
}

/** Body that spins about its own axis every frame it is drawn. */
export class SpinningBody extends CelestialBody {
  spinAngle = 0;
  /** Degrees per frame; negative spins counter-clockwise. */
  spinVelocity = 0;

  protected advanceSpin(): void {
    this.spinAngle = (this.spinAngle + this.spinVelocity) % 360;
  }

  protected override drawBody(ctx: CanvasRenderingContext2D): void {
    this.advanceSpin();
    drawImageCentered(ctx, this.image, this.center, this.radius, this.spinAngle);
  }
}

export interface MoonOptions extends BodyOptions {
  shadow: HTMLImageElement;
  lightSource: Point;
}

/** Moon keeps one face to its pivot and casts a shadow away from the light source. */
export class MoonBody extends CelestialBody {
  private readonly shadow: HTMLImageElement;
  private readonly lightSource: Point;

  constructor({ shadow, lightSource, ...rest }: MoonOptions) {
    super(rest);
    this.shadow = shadow;
    this.lightSource = lightSource;
  }

  protected override drawBody(ctx: CanvasRenderingContext2D): void {
    const facing = angleBetween(this.pivot, this.center, new Point(this.pivot.x + 100, this.pivot.y));
    drawImageCentered(ctx, this.image, this.center, this.radius, facing);

    const shadowAngle = angleBetween(this.center, this.lightSource, new Point(this.center.x + 100, this.center.y));
    drawImageCentered(ctx, this.shadow, this.center, this.radius, shadowAngle, 0.4);
  }
}

export const NAKSHATRA_SEGMENTS = 27;

/** Rotating star field divided into 27 nakshatra segments. */
export class StarField extends SpinningBody {
  protected override drawBody(ctx: CanvasRenderingContext2D): void {
    this.advanceSpin();
    drawImageCentered(ctx, this.image, this.center, this.radius, this.spinAngle);

    ctx.beginPath();
    ctx.arc(this.center.x, this.center.y, this.radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'orange';
    ctx.stroke();

    for (let i = 0; i < NAKSHATRA_SEGMENTS; i++) {
      const radians = ((this.spinAngle + i * (360 / NAKSHATRA_SEGMENTS)) * Math.PI) / 180;
      const edge = this.center.clone().move({
        x: this.radius * Math.cos(radians),
        y: this.radius * Math.sin(radians),
      });
      drawLine(ctx, this.center, edge, 'orange');
    }
  }
}
