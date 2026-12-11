export function shouldRevealNavigation(upwardDelta: number, elapsedMs: number): boolean {
  return upwardDelta >= 75 && upwardDelta / Math.max(elapsedMs, 1) >= 0.9;
}
