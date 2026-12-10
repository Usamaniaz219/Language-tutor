export const PERFECT_BONUS = 5;

/** Local calendar date as YYYY-MM-DD. */
export function dateKey(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function lessonXp(baseXp: number, mistakes: number): number {
  return mistakes === 0 ? baseXp + PERFECT_BONUS : baseXp;
}

function dayBefore(day: string): string {
  const [y, m, d] = day.split("-").map(Number);
  return dateKey(new Date(y, m - 1, d - 1));
}

export type Streak = { streak: number; lastActiveDay: string | null };

/** Streak after being active on `today`. */
export function nextStreak(current: Streak, today: string): Streak {
  if (current.lastActiveDay === today) return current;
  const continues = current.lastActiveDay !== null && current.lastActiveDay === dayBefore(today);
  return { streak: continues ? current.streak + 1 : 1, lastActiveDay: today };
}

/** The streak to display: 0 once a whole day has been missed. */
export function visibleStreak(current: Streak, today: string): number {
  const { lastActiveDay } = current;
  return lastActiveDay === today || lastActiveDay === dayBefore(today) ? current.streak : 0;
}

export function xpForDay(log: Record<string, number>, day: string): number {
  return log[day] ?? 0;
}

/** Lessons unlock in order: the first is open, each next one needs the one before it. */
export function isLessonUnlocked(order: string[], completed: string[], lessonId: string): boolean {
  const index = order.indexOf(lessonId);
  if (index === -1) return false;
  return index === 0 || completed.includes(order[index - 1]);
}
