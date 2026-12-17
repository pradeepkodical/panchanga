import { Point, pointToward, rotatePoint, type Vector } from './geometry';

export function drawLine(ctx: CanvasRenderingContext2D, p1: Vector, p2: Vector, color = '#333'): void {
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.strokeStyle = color;
  ctx.stroke();
}

export function drawImageCentered(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  center: Vector,
  radius: number,
  rotationDegrees = 0,
  alpha = 1,
): void {
  ctx.save();
  ctx.translate(center.x, center.y);
  if (rotationDegrees) ctx.rotate((rotationDegrees * Math.PI) / 180);
  ctx.globalAlpha = alpha;
  ctx.drawImage(image, -radius, -radius, radius * 2, radius * 2);
  ctx.restore();
}

/** Short orange ticks on the moon marking the terminator (lit/unlit boundary). */
export function drawTerminator(ctx: CanvasRenderingContext2D, sun: Vector, moon: Point): void {
  const p = new Point(sun.x, sun.y);
  rotatePoint(p, moon, -90);
  drawLine(ctx, moon, pointToward(moon, p, 15), 'orange');
  rotatePoint(p, moon, 180);
  drawLine(ctx, moon, pointToward(moon, p, 15), 'orange');
}

export function drawTriangle(ctx: CanvasRenderingContext2D, a: Vector, b: Vector, c: Vector): void {
  drawLine(ctx, a, b, 'yellow');
  drawLine(ctx, b, c, 'yellow');
  drawLine(ctx, c, a, 'yellow');
}

export function drawBackdrop(ctx: CanvasRenderingContext2D, background: HTMLImageElement): void {
  const { width, height } = ctx.canvas;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(background, 0, 0, width, height);
}

const CAPTION_BASELINES = [20, 45, 65] as const;

export function drawCaptions(ctx: CanvasRenderingContext2D, lines: readonly string[]): void {
  ctx.fillStyle = '#fff';
  ctx.font = '18px serif';
  lines.forEach((line, i) => ctx.fillText(line, 10, CAPTION_BASELINES[i] ?? 20 + i * 22));
}

export function drawCornerImage(ctx: CanvasRenderingContext2D, image: HTMLImageElement, size = 100): void {
  ctx.drawImage(image, ctx.canvas.width - size, 0, size, size);
}
