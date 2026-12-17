export const rules = {
  easy: { count: 4, seconds: 20, points: 100 },
  medium: { count: 3, seconds: 17, points: 200 },
  hard: { count: 3, seconds: 15, points: 300 },
};

export const multiplier = run => run >= 5 ? 1.5 : run >= 3 ? 1.2 : 1;
export function award(level, seconds, streak, last) {
  const speed = Math.min(50, Math.round(seconds * 50 / rules[level].seconds));
  const points = Math.round((rules[level].points + speed) * multiplier(streak) * (last ? 2 : 1));
  return { speed, points };
}
