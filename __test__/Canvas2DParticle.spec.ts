import { ParticleWay } from "@masatomakino/particle-waypoint";
import { describe, expect, it, vi } from "vitest";
import { Canvas2DParticle } from "../src/index.js";
import { generateParticle, initCanvas } from "./Common.js";
import { getImageElement } from "./TestImage.js";

describe("Canvas2DParticle", () => {
  it("draws the bitmap centered on the position on the path", () => {
    const bitmap = document.createElement("canvas");
    bitmap.width = bitmap.height = 8;
    const bitmapContext = bitmap.getContext("2d")!;
    bitmapContext.fillRect(0, 0, 8, 8);

    const ctx = initCanvas().getContext("2d")!;
    const particle = new Canvas2DParticle(
      new ParticleWay([
        [100, 50],
        [200, 50],
      ]),
    );
    particle.init(ctx, bitmap, 0, 0);
    particle.update(0.5);
    particle.draw();

    const alphaAt = (x: number, y: number) =>
      ctx.getImageData(x, y, 1, 1).data[3];
    expect(alphaAt(146, 46)).toBe(255);
    expect(alphaAt(153, 53)).toBe(255);
    expect(alphaAt(145, 45)).toBe(0);
    expect(alphaAt(154, 54)).toBe(0);
  });

  it("keeps the random offset within rangeR", () => {
    const ctx = initCanvas().getContext("2d")!;
    const drawImage = vi.spyOn(ctx, "drawImage");
    const bitmap = document.createElement("canvas");
    bitmap.width = bitmap.height = 8;
    const rangeR = 20;
    const way = new ParticleWay([
      [0, 100],
      [200, 100],
    ]);

    for (let i = 0; i < 50; i++) {
      const particle = new Canvas2DParticle(way);
      particle.init(ctx, bitmap, rangeR, Math.PI);
      particle.update(0.5);
      particle.draw();
    }

    const offsets = drawImage.mock.calls.flatMap(([, x, y]) => [
      Math.abs(x + 4 - 100),
      Math.abs(y + 4 - 100),
    ]);
    expect(Math.max(...offsets)).toBeGreaterThan(0);
    expect(Math.max(...offsets)).toBeLessThanOrEqual(rangeR);
  });

  it("skips drawing after dispose(), which clears the context and the bitmap", async () => {
    const ctx = initCanvas().getContext("2d")!;
    const particle = generateParticle();
    particle.init(ctx, await getImageElement(), 0, 0);
    particle.dispose();
    expect(() => particle.draw()).not.toThrow();
  });

  it("returns the ratio from update(), as the base class does", () => {
    const particle = generateParticle();
    expect(particle.update(0.0)).toBe(0);
    expect(particle.update(0.5)).toBe(0.5);
    expect(particle.update(1.0)).toBe(1);
  });
});
