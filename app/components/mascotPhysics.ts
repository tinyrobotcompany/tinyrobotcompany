/* ------------------------------------------------------------------
   Pure maths for the mascot's playful nudge: the pointer touches her,
   she gets pushed away from it, then eases back to her cruising speed.
------------------------------------------------------------------ */

export type Vec = { x: number; y: number };

/** How much of the pointer's own speed carries into the push. */
const POINTER_CARRY = 0.5;
/** A nudge is at least this many times the cruising speed... */
const MIN_PUSH = 2.5;
/** ...and never more than this, however wild the swipe. */
const MAX_PUSH = 6;
/** How quickly extra speed bleeds away, per second (exponential). */
const RELAX_RATE = 3.5;

/** True when the pointer is inside the robot's circle. */
export function isTouching(pointer: Vec, robot: Vec & { r: number }): boolean {
  return Math.hypot(pointer.x - robot.x, pointer.y - robot.y) <= robot.r;
}

/**
 * The robot's velocity after the pointer touches her: away from the pointer
 * (or along its movement if it lands dead centre), faster the faster it moved.
 */
export function nudge(velocity: Vec, pointer: Vec, centre: Vec, pointerVelocity: Vec, cruise: number): Vec {
  let dx = centre.x - pointer.x;
  let dy = centre.y - pointer.y;
  let len = Math.hypot(dx, dy);
  if (len < 1) {
    dx = pointerVelocity.x;
    dy = pointerVelocity.y;
    len = Math.hypot(dx, dy);
  }
  if (len < 1e-6) {
    dx = velocity.x;
    dy = velocity.y;
    len = Math.hypot(dx, dy) || 1;
  }
  const push = Math.min(
    cruise * MAX_PUSH,
    Math.max(cruise * MIN_PUSH, Math.hypot(pointerVelocity.x, pointerVelocity.y) * POINTER_CARRY),
  );
  return { x: (dx / len) * push, y: (dy / len) * push };
}

/** Ease speed back towards cruising, keeping the heading. */
export function relax(velocity: Vec, cruise: number, dt: number): Vec {
  const speed = Math.hypot(velocity.x, velocity.y);
  if (speed === 0 || Math.abs(speed - cruise) < 1e-9) return velocity;
  const next = cruise + (speed - cruise) * Math.exp(-RELAX_RATE * dt);
  const k = Math.abs(next - cruise) < 0.01 ? cruise / speed : next / speed;
  return { x: velocity.x * k, y: velocity.y * k };
}
