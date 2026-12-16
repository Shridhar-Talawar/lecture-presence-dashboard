import { describe, expect, it } from "vitest";
import { canFinalizeAttendance, hasRoomConflict, isBelowAttendanceMinimum } from "@/lib/rules";
import { weekSchedule } from "@/lib/data";

describe("Attendance rules", () => {
  it("treats 75% as meeting the minimum and 74.9% as below it", () => {
    expect(isBelowAttendanceMinimum(75)).toBe(false);
    expect(isBelowAttendanceMinimum(74.9)).toBe(true);
  });

  it("blocks finalization while any record needs review", () => {
    expect(canFinalizeAttendance(["Present", "Needs Review", "Absent"])).toBe(false);
    expect(canFinalizeAttendance(["Present", "Late", "Absent"])).toBe(true);
  });

  it("detects an overlapping class in the same room and day", () => {
    expect(hasRoomConflict(weekSchedule, { day: "Monday", room: "A-204", start: "09:30", end: "10:15" })).toBe(true);
    expect(hasRoomConflict(weekSchedule, { day: "Monday", room: "B-102", start: "09:30", end: "10:15" })).toBe(false);
  });
});
