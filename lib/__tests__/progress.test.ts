import { dateKey, isLessonUnlocked, lessonXp, nextStreak, visibleStreak, xpForDay } from "@/lib/progress";

describe("dateKey", () => {
  it("uses the local calendar date", () => {
    expect(dateKey(new Date(2026, 11, 9, 23, 59))).toBe("2026-12-09");
    expect(dateKey(new Date(2026, 0, 5, 0, 1))).toBe("2026-01-05");
  });
});

describe("lessonXp", () => {
  it("adds a 5 XP bonus for a perfect lesson", () => {
    expect(lessonXp(10, 0)).toBe(15);
  });

  it("gives the base XP when there were mistakes", () => {
    expect(lessonXp(10, 3)).toBe(10);
  });
});

describe("nextStreak", () => {
  it("starts at 1 on the first active day", () => {
    expect(nextStreak({ streak: 0, lastActiveDay: null }, "2026-12-09")).toEqual({ streak: 1, lastActiveDay: "2026-12-09" });
  });

  it("does not count the same day twice", () => {
    expect(nextStreak({ streak: 4, lastActiveDay: "2026-12-09" }, "2026-12-09")).toEqual({ streak: 4, lastActiveDay: "2026-12-09" });
  });

  it("grows on consecutive days, across month and year ends", () => {
    expect(nextStreak({ streak: 4, lastActiveDay: "2026-12-09" }, "2026-12-10").streak).toBe(5);
    expect(nextStreak({ streak: 2, lastActiveDay: "2026-11-30" }, "2026-12-01").streak).toBe(3);
    expect(nextStreak({ streak: 9, lastActiveDay: "2026-12-31" }, "2027-01-01").streak).toBe(10);
  });

  it("resets to 1 after a missed day", () => {
    expect(nextStreak({ streak: 7, lastActiveDay: "2026-12-07" }, "2026-12-09").streak).toBe(1);
  });
});

describe("xpForDay", () => {
  it("returns XP earned on that day, or 0", () => {
    const log = { "2026-12-09": 25, "2026-12-08": 10 };
    expect(xpForDay(log, "2026-12-09")).toBe(25);
    expect(xpForDay(log, "2026-12-10")).toBe(0);
  });
});

describe("isLessonUnlocked", () => {
  const order = ["es-1", "es-2", "es-3"];

  it("always unlocks the first lesson", () => {
    expect(isLessonUnlocked(order, [], "es-1")).toBe(true);
  });

  it("unlocks a lesson once the previous one is complete", () => {
    expect(isLessonUnlocked(order, ["es-1"], "es-2")).toBe(true);
    expect(isLessonUnlocked(order, ["es-1"], "es-3")).toBe(false);
  });

  it("keeps unknown lessons locked", () => {
    expect(isLessonUnlocked(order, ["es-1", "es-2", "es-3"], "fr-1")).toBe(false);
  });
});

describe("visibleStreak", () => {
  it("shows the streak while today or yesterday was active, else 0", () => {
    expect(visibleStreak({ streak: 3, lastActiveDay: "2026-12-09" }, "2026-12-09")).toBe(3);
    expect(visibleStreak({ streak: 3, lastActiveDay: "2026-12-08" }, "2026-12-09")).toBe(3);
    expect(visibleStreak({ streak: 3, lastActiveDay: "2026-12-07" }, "2026-12-09")).toBe(0);
    expect(visibleStreak({ streak: 0, lastActiveDay: null }, "2026-12-09")).toBe(0);
  });
});
