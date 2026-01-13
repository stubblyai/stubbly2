/**
 * Session Status Logic
 * 
 * Determines session status based on:
 * - scheduled_date
 * - completion status
 * - current date
 */

export type SessionStatusDisplay = "upcoming" | "today" | "overdue" | "completed" | "locked";

export interface SessionStatusInfo {
  display: SessionStatusDisplay;
  label: string;
  isClickable: boolean;
}

/**
 * Calculate session status display
 */
export function calculateSessionStatus(
  scheduledDate: string | null,
  isCompleted: boolean,
  currentDate: Date = new Date()
): SessionStatusInfo {
  // Completed sessions override all other states
  if (isCompleted) {
    return {
      display: "completed",
      label: "✓ Completed",
      isClickable: true, // Still clickable to review
    };
  }

  if (!scheduledDate) {
    return {
      display: "locked",
      label: "Locked",
      isClickable: false,
    };
  }

  const scheduled = new Date(scheduledDate);
  const today = new Date(currentDate);
  today.setHours(0, 0, 0, 0);
  scheduled.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((scheduled.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return {
      display: "today",
      label: "Today",
      isClickable: true,
    };
  } else if (diffDays === 1) {
    return {
      display: "upcoming",
      label: "Tomorrow",
      isClickable: false,
    };
  } else if (diffDays > 1) {
    return {
      display: "upcoming",
      label: `In ${diffDays} days`,
      isClickable: false,
    };
  } else {
    // diffDays < 0 (past date)
    return {
      display: "overdue",
      label: "Overdue",
      isClickable: true,
    };
  }
}

/**
 * Check if session should be unlocked (available)
 */
export function shouldUnlockSession(
  scheduledDate: string | null,
  isCompleted: boolean,
  currentDate: Date = new Date()
): boolean {
  if (isCompleted) return true; // Completed sessions are always available

  if (!scheduledDate) return false;

  const scheduled = new Date(scheduledDate);
  const today = new Date(currentDate);
  today.setHours(0, 0, 0, 0);
  scheduled.setHours(0, 0, 0, 0);

  // Unlock if scheduled date is today or in the past
  return scheduled.getTime() <= today.getTime();
}
