// The start screen's camera turns round the table. An upright phone needs it so far back that a full turn would pass
// through the wall lamps and the frames along the long sides, so there it sways round the nearest short end instead.

/** how far from the short end the upright camera swings, in radians */
export const SWAY = 0.6;

/** 1 or -1: which way the camera at angle `az` goes on; `turn` is the way it was going */
export function introTurn(az: number, turn: number, upright: boolean): number {
  if (!upright) return 1;
  const off = az - Math.PI * Math.round(az / Math.PI);
  return off > SWAY ? -1 : off < -SWAY ? 1 : turn;
}
