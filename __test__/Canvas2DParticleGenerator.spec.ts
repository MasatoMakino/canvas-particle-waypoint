import { ParticleWay } from "@masatomakino/particle-waypoint";
import { describe, expect, it } from "vitest";
import { getHeartPath } from "../demoSrc/SamplePath.js";
import { Canvas2DParticle, Canvas2DParticleGenerator } from "../src/index.js";
import { initCanvas } from "./Common.js";
import { getImageElement } from "./TestImage.js";

describe("Canvas2DParticleGenerator", () => {
  const generateContextAndWay = () => {
    const ctx = initCanvas().getContext("2d")!;
    const particleWay = new ParticleWay(getHeartPath());
    return { ctx, particleWay };
  };

  it("applies the ranges of the option", async () => {
    const { ctx, particleWay } = generateContextAndWay();
    const image = await getImageElement();
    const generator = new Canvas2DParticleGenerator(ctx, particleWay, image, {
      rangeR: 3.0,
      rangeRotationSpeed: 1.0,
    });
    expect(generator.rangeR).toBe(3.0);
    expect(generator.rangeRotationSpeed).toBe(1.0);
  });

  it("throws for an empty bitmap array, because it has nothing to draw", () => {
    const { ctx, particleWay } = generateContextAndWay();
    expect(() => new Canvas2DParticleGenerator(ctx, particleWay, [])).toThrow();
  });

  it("generates particles that draw on the canvas", async () => {
    const { ctx, particleWay } = generateContextAndWay();
    const image = await getImageElement();
    const generator = new Canvas2DParticleGenerator(ctx, particleWay, [image]);
    generator.generateAll();

    const { particles } = generator.particleContainer;
    expect(particles.length).toBeGreaterThan(0);
    expect(particles.every((p) => p instanceof Canvas2DParticle)).toBe(true);
    expect(() => generator.draw()).not.toThrow();
  });

  it("accepts draw() before the first particle", async () => {
    const { ctx, particleWay } = generateContextAndWay();
    const image = await getImageElement();
    const generator = new Canvas2DParticleGenerator(ctx, particleWay, image);
    expect(() => generator.draw()).not.toThrow();
  });
});
