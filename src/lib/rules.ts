import type { AttendanceStatus, ScheduleItem } from "@/lib/data";

export const MINIMUM_ATTENDANCE_PERCENTAGE = 75;

export function isBelowAttendanceMinimum(percentage: number) {
  return percentage < MINIMUM_ATTENDANCE_PERCENTAGE;
}

export function canFinalizeAttendance(statuses: AttendanceStatus[]) {
  return statuses.every((status) => status !== "Needs Review");
}

export function hasRoomConflict(items: ScheduleItem[], candidate: Pick<ScheduleItem, "day" | "room" | "start" | "end">) {
  return items.some((item) => item.day === candidate.day && item.room === candidate.room && item.start < candidate.end && item.end > candidate.start);
}
