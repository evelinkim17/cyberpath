const COMPLETED_LESSONS_KEY = "cyberpath_completed_lessons";
const XP_KEY = "cyberpath_xp";

export function getCompletedLessons(): string[] {
  const data = localStorage.getItem(COMPLETED_LESSONS_KEY);

  if (!data) {
    return [];
  }

  return JSON.parse(data);
}

export function completeLesson(
  lessonId: string,
  xp: number
) {
  const completedLessons = getCompletedLessons();

  if (!completedLessons.includes(lessonId)) {
    completedLessons.push(lessonId);
    localStorage.setItem(
      COMPLETED_LESSONS_KEY,
      JSON.stringify(completedLessons)
    );

    const currentXP = Number(
      localStorage.getItem(XP_KEY) || "0"
    );

    localStorage.setItem(
      XP_KEY,
      String(currentXP + xp)
    );
  }
}

export function getXP(): number {
  return Number(
    localStorage.getItem(XP_KEY) || "0"
  );
}