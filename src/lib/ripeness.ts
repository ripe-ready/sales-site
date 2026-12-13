/** Banana peel colour by commercial colour stage (1 = green, 5 = yellow, 7 = spotted). Stages past 7 are overripe. */
export const STOPS: ReadonlyArray<readonly [number, string]> = [
  [1, "#5f9a45"],
  [3, "#b4c14a"],
  [5, "#f6cf3a"],
  [6.5, "#efbb30"],
  [8, "#b07f2c"],
  [9, "#6b4723"],
];

const channel = (hex: string, i: number): number => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);

export function peelColor(stage: number): string {
  const first = STOPS[0]!;
  const last = STOPS[STOPS.length - 1]!;
  const s = Math.min(last[0], Math.max(first[0], stage));
  for (let i = 1; i < STOPS.length; i++) {
    const a = STOPS[i - 1]!;
    const b = STOPS[i]!;
    if (s <= b[0]) {
      const t = (s - a[0]) / (b[0] - a[0]);
      const rgb = [0, 1, 2].map((c) => Math.round(channel(a[1], c) + (channel(b[1], c) - channel(a[1], c)) * t));
      return `rgb(${rgb.join(" ")})`;
    }
  }
  return last[1];
}

export function spotOpacity(stage: number): number {
  return Math.min(1, Math.max(0, (stage - 5.6) / 1.4));
}

/** Stage of banana `i` on day `day` in a Banana Box: each reaches stage 5 on its own day. */
export const boxStage = (i: number, day: number): number => 5 - (i - day) * 0.65;

/** Stage of every banana in an ordinary bunch on day `day`. */
export const bunchStage = (day: number): number => 4 + day * 0.8;
