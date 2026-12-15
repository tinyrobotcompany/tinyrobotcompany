import { describe, expect, it } from "vitest";
import { isTouching, nudge, relax } from "./mascotPhysics";

const speed = (v: { x: number; y: number }) => Math.hypot(v.x, v.y);

describe("isTouching", () => {
  const robot = { x: 100, y: 100, r: 40 };

  it("is true when the pointer is inside the robot's circle", () => {
    expect(isTouching({ x: 120, y: 110 }, robot)).toBe(true);
  });

  it("is false when the pointer is outside it", () => {
    expect(isTouching({ x: 150, y: 150 }, robot)).toBe(false);
  });
});

describe("nudge", () => {
  it("pushes the robot away from the pointer, faster than cruising", () => {
    const v = nudge({ x: 95, y: 0 }, { x: 80, y: 100 }, { x: 100, y: 100 }, { x: 0, y: 0 }, 95);
    expect(v.x).toBeGreaterThan(0);
    expect(Math.abs(v.y)).toBeLessThan(Math.abs(v.x));
    expect(speed(v)).toBeGreaterThan(95);
  });

  it("pushes harder when the pointer moves faster, up to a cap", () => {
    const slow = nudge({ x: 0, y: 95 }, { x: 100, y: 80 }, { x: 100, y: 100 }, { x: 0, y: 100 }, 95);
    const fast = nudge({ x: 0, y: 95 }, { x: 100, y: 80 }, { x: 100, y: 100 }, { x: 0, y: 2000 }, 95);
    const wild = nudge({ x: 0, y: 95 }, { x: 100, y: 80 }, { x: 100, y: 100 }, { x: 0, y: 1e6 }, 95);
    expect(speed(fast)).toBeGreaterThan(speed(slow));
    expect(speed(wild)).toBeLessThanOrEqual(95 * 6);
  });

  it("follows the pointer's movement when it lands dead centre", () => {
    const v = nudge({ x: 95, y: 0 }, { x: 100, y: 100 }, { x: 100, y: 100 }, { x: 0, y: -300 }, 95);
    expect(v.y).toBeLessThan(0);
  });
});

describe("relax", () => {
  it("eases a nudged robot back towards cruising speed, keeping its heading", () => {
    let v = { x: 400, y: 300 };
    for (let i = 0; i < 120; i++) v = relax(v, 95, 1 / 60);
    expect(speed(v)).toBeCloseTo(95, 0);
    expect(v.y / v.x).toBeCloseTo(0.75, 5);
  });

  it("leaves a cruising robot unchanged", () => {
    expect(relax({ x: 95, y: 0 }, 95, 1 / 60)).toEqual({ x: 95, y: 0 });
  });
});
