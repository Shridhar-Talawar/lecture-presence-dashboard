export type Role = "admin" | "teacher" | "student";
export type AttendanceStatus = "Present" | "Absent" | "Late" | "Needs Review";

export interface Student {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  department: string;
  semester: string;
  section: string;
  attendance: number;
  faceEnrolled: boolean;
  status: "Active" | "Inactive";
}

export interface Teacher {
  id: string;
  name: string;
  employeeId: string;
  email: string;
  department: string;
  subjects: string[];
  classes: number;
  status: "Active" | "Inactive";
}

export interface Subject {
  code: string;
  name: string;
  department: string;
  semester: string;
  teacher: string;
  credits: number;
  students: number;
}

export interface ClassGroup {
  id: string;
  name: string;
  department: string;
  semester: string;
  section: string;
  students: number;
  advisor: string;
  room: string;
}

export interface Classroom {
  id: string;
  name: string;
  building: string;
  capacity: number;
  camera: string;
  cameraStatus: "Online" | "Offline" | "Maintenance";
  lastSeen: string;
}

export interface ScheduleItem {
  id: string;
  day: string;
  start: string;
  end: string;
  subject: string;
  code: string;
  className: string;
  room: string;
  teacher: string;
  type?: "Lecture" | "Lab";
}

export interface AttendanceRecord {
  id: string;
  date: string;
  subject: string;
  code: string;
  time: string;
  status: AttendanceStatus;
  classroom: string;
  markedBy: string;
}

export const demoAccounts: Record<Role, { email: string; password: string; name: string }> = {
  admin: { email: "admin@attendwise.edu", password: "demo123", name: "Dr. Meera Nair" },
  teacher: { email: "teacher@attendwise.edu", password: "demo123", name: "Prof. Arjun Rao" },
  student: { email: "student@attendwise.edu", password: "demo123", name: "Aarav Sharma" },
};

export const initialStudents: Student[] = [
  { id: "STU-001", name: "Aarav Sharma", rollNo: "CS23B101", email: "aarav.sharma@college.edu", department: "Computer Science", semester: "5th", section: "A", attendance: 92, faceEnrolled: true, status: "Active" },
  { id: "STU-002", name: "Diya Patel", rollNo: "CS23B102", email: "diya.patel@college.edu", department: "Computer Science", semester: "5th", section: "A", attendance: 96, faceEnrolled: true, status: "Active" },
  { id: "STU-003", name: "Rohan Mehta", rollNo: "CS23B103", email: "rohan.mehta@college.edu", department: "Computer Science", semester: "5th", section: "A", attendance: 78, faceEnrolled: true, status: "Active" },
  { id: "STU-004", name: "Ananya Iyer", rollNo: "CS23B104", email: "ananya.iyer@college.edu", department: "Computer Science", semester: "5th", section: "A", attendance: 89, faceEnrolled: false, status: "Active" },
  { id: "STU-005", name: "Kabir Singh", rollNo: "CS23B105", email: "kabir.singh@college.edu", department: "Computer Science", semester: "5th", section: "A", attendance: 72, faceEnrolled: true, status: "Active" },
  { id: "STU-006", name: "Saanvi Reddy", rollNo: "CS23B106", email: "saanvi.reddy@college.edu", department: "Computer Science", semester: "5th", section: "A", attendance: 94, faceEnrolled: true, status: "Active" },
  { id: "STU-007", name: "Vihaan Joshi", rollNo: "CS23B107", email: "vihaan.joshi@college.edu", department: "Computer Science", semester: "5th", section: "A", attendance: 85, faceEnrolled: false, status: "Active" },
  { id: "STU-008", name: "Myra Kapoor", rollNo: "CS23B108", email: "myra.kapoor@college.edu", department: "Computer Science", semester: "5th", section: "A", attendance: 91, faceEnrolled: true, status: "Active" },
  { id: "STU-009", name: "Advait Kulkarni", rollNo: "EC23B065", email: "advait.k@college.edu", department: "Electronics", semester: "5th", section: "B", attendance: 88, faceEnrolled: true, status: "Active" },
  { id: "STU-010", name: "Ishita Bose", rollNo: "ME23B042", email: "ishita.bose@college.edu", department: "Mechanical", semester: "5th", section: "A", attendance: 81, faceEnrolled: true, status: "Inactive" },
];

export const initialTeachers: Teacher[] = [
  { id: "TCH-001", name: "Prof. Arjun Rao", employeeId: "NIT-T1042", email: "arjun.rao@college.edu", department: "Computer Science", subjects: ["Data Structures", "Database Systems"], classes: 18, status: "Active" },
  { id: "TCH-002", name: "Dr. Nandini Shah", employeeId: "NIT-T1038", email: "nandini.shah@college.edu", department: "Computer Science", subjects: ["Computer Networks", "Operating Systems"], classes: 16, status: "Active" },
  { id: "TCH-003", name: "Prof. Vikram Menon", employeeId: "NIT-T1061", email: "vikram.menon@college.edu", department: "Mathematics", subjects: ["Discrete Mathematics"], classes: 12, status: "Active" },
  { id: "TCH-004", name: "Dr. Kavya Desai", employeeId: "NIT-T1027", email: "kavya.desai@college.edu", department: "Electronics", subjects: ["Digital Electronics", "Embedded Systems"], classes: 15, status: "Active" },
  { id: "TCH-005", name: "Prof. Sameer Khan", employeeId: "NIT-T1054", email: "sameer.khan@college.edu", department: "Mechanical", subjects: ["Thermodynamics"], classes: 10, status: "Active" },
  { id: "TCH-006", name: "Dr. Ritu Malhotra", employeeId: "NIT-T1019", email: "ritu.malhotra@college.edu", department: "Physics", subjects: ["Engineering Physics"], classes: 8, status: "Inactive" },
];

export const initialSubjects: Subject[] = [
  { code: "CS501", name: "Data Structures & Algorithms", department: "Computer Science", semester: "5th", teacher: "Prof. Arjun Rao", credits: 4, students: 64 },
  { code: "CS502", name: "Database Management Systems", department: "Computer Science", semester: "5th", teacher: "Prof. Arjun Rao", credits: 4, students: 64 },
  { code: "CS503", name: "Computer Networks", department: "Computer Science", semester: "5th", teacher: "Dr. Nandini Shah", credits: 3, students: 62 },
  { code: "CS504", name: "Operating Systems", department: "Computer Science", semester: "5th", teacher: "Dr. Nandini Shah", credits: 4, students: 62 },
  { code: "MA501", name: "Discrete Mathematics", department: "Mathematics", semester: "5th", teacher: "Prof. Vikram Menon", credits: 3, students: 64 },
  { code: "EC501", name: "Embedded Systems", department: "Electronics", semester: "5th", teacher: "Dr. Kavya Desai", credits: 4, students: 48 },
];

export const initialClasses: ClassGroup[] = [
  { id: "CLS-01", name: "CSE 5A", department: "Computer Science", semester: "5th", section: "A", students: 64, advisor: "Prof. Arjun Rao", room: "A-204" },
  { id: "CLS-02", name: "CSE 5B", department: "Computer Science", semester: "5th", section: "B", students: 62, advisor: "Dr. Nandini Shah", room: "A-205" },
  { id: "CLS-03", name: "ECE 5A", department: "Electronics", semester: "5th", section: "A", students: 48, advisor: "Dr. Kavya Desai", room: "B-102" },
  { id: "CLS-04", name: "ME 5A", department: "Mechanical", semester: "5th", section: "A", students: 55, advisor: "Prof. Sameer Khan", room: "C-301" },
];

export const initialClassrooms: Classroom[] = [
  { id: "RM-01", name: "A-204", building: "Academic Block A", capacity: 72, camera: "CAM-A204-01", cameraStatus: "Online", lastSeen: "Just now" },
  { id: "RM-02", name: "A-205", building: "Academic Block A", capacity: 72, camera: "CAM-A205-01", cameraStatus: "Online", lastSeen: "Just now" },
  { id: "RM-03", name: "B-102", building: "Innovation Block B", capacity: 60, camera: "CAM-B102-01", cameraStatus: "Offline", lastSeen: "18 min ago" },
  { id: "RM-04", name: "C-301", building: "Engineering Block C", capacity: 80, camera: "CAM-C301-01", cameraStatus: "Online", lastSeen: "Just now" },
  { id: "RM-05", name: "Lab-2", building: "Academic Block A", capacity: 40, camera: "CAM-LAB2-01", cameraStatus: "Maintenance", lastSeen: "2 hr ago" },
  { id: "RM-06", name: "Seminar Hall", building: "Innovation Block B", capacity: 120, camera: "CAM-SH01-01", cameraStatus: "Online", lastSeen: "Just now" },
];

export const weekSchedule: ScheduleItem[] = [
  { id: "SCH-01", day: "Monday", start: "09:00", end: "09:50", subject: "Data Structures & Algorithms", code: "CS501", className: "CSE 5A", room: "A-204", teacher: "Prof. Arjun Rao" },
  { id: "SCH-02", day: "Monday", start: "10:00", end: "10:50", subject: "Database Management Systems", code: "CS502", className: "CSE 5A", room: "A-204", teacher: "Prof. Arjun Rao" },
  { id: "SCH-03", day: "Monday", start: "11:10", end: "12:00", subject: "Computer Networks", code: "CS503", className: "CSE 5B", room: "A-205", teacher: "Dr. Nandini Shah" },
  { id: "SCH-04", day: "Tuesday", start: "09:00", end: "09:50", subject: "Operating Systems", code: "CS504", className: "CSE 5A", room: "A-204", teacher: "Dr. Nandini Shah" },
  { id: "SCH-05", day: "Tuesday", start: "10:00", end: "11:50", subject: "Database Systems Lab", code: "CS502L", className: "CSE 5A", room: "Lab-2", teacher: "Prof. Arjun Rao", type: "Lab" },
  { id: "SCH-06", day: "Wednesday", start: "09:00", end: "09:50", subject: "Data Structures & Algorithms", code: "CS501", className: "CSE 5A", room: "A-204", teacher: "Prof. Arjun Rao" },
  { id: "SCH-07", day: "Wednesday", start: "10:00", end: "10:50", subject: "Discrete Mathematics", code: "MA501", className: "CSE 5A", room: "A-204", teacher: "Prof. Vikram Menon" },
  { id: "SCH-08", day: "Wednesday", start: "11:10", end: "12:00", subject: "Database Management Systems", code: "CS502", className: "CSE 5A", room: "A-204", teacher: "Prof. Arjun Rao" },
  { id: "SCH-09", day: "Thursday", start: "09:00", end: "09:50", subject: "Computer Networks", code: "CS503", className: "CSE 5A", room: "A-205", teacher: "Dr. Nandini Shah" },
  { id: "SCH-10", day: "Thursday", start: "10:00", end: "10:50", subject: "Data Structures & Algorithms", code: "CS501", className: "CSE 5A", room: "A-204", teacher: "Prof. Arjun Rao" },
  { id: "SCH-11", day: "Friday", start: "09:00", end: "09:50", subject: "Database Management Systems", code: "CS502", className: "CSE 5A", room: "A-204", teacher: "Prof. Arjun Rao" },
  { id: "SCH-12", day: "Friday", start: "10:00", end: "11:50", subject: "Data Structures Lab", code: "CS501L", className: "CSE 5A", room: "Lab-2", teacher: "Prof. Arjun Rao", type: "Lab" },
];

export const initialAttendance: AttendanceRecord[] = [
  { id: "ATT-01", date: "2026-12-16", subject: "Data Structures & Algorithms", code: "CS501", time: "09:04 AM", status: "Present", classroom: "A-204", markedBy: "Face recognition" },
  { id: "ATT-02", date: "2026-12-15", subject: "Database Management Systems", code: "CS502", time: "10:02 AM", status: "Present", classroom: "A-204", markedBy: "Face recognition" },
  { id: "ATT-03", date: "2026-12-15", subject: "Discrete Mathematics", code: "MA501", time: "11:18 AM", status: "Late", classroom: "A-204", markedBy: "Prof. Vikram Menon" },
  { id: "ATT-04", date: "2026-12-14", subject: "Computer Networks", code: "CS503", time: "—", status: "Absent", classroom: "A-205", markedBy: "System" },
  { id: "ATT-05", date: "2026-12-14", subject: "Data Structures & Algorithms", code: "CS501", time: "09:03 AM", status: "Present", classroom: "A-204", markedBy: "Face recognition" },
  { id: "ATT-06", date: "2026-12-11", subject: "Operating Systems", code: "CS504", time: "09:05 AM", status: "Present", classroom: "A-204", markedBy: "Face recognition" },
  { id: "ATT-07", date: "2026-12-11", subject: "Database Management Systems", code: "CS502", time: "10:07 AM", status: "Present", classroom: "A-204", markedBy: "Face recognition" },
  { id: "ATT-08", date: "2026-12-10", subject: "Data Structures & Algorithms", code: "CS501", time: "09:02 AM", status: "Present", classroom: "A-204", markedBy: "Face recognition" },
  { id: "ATT-09", date: "2026-12-10", subject: "Discrete Mathematics", code: "MA501", time: "—", status: "Absent", classroom: "A-204", markedBy: "System" },
  { id: "ATT-10", date: "2026-12-09", subject: "Computer Networks", code: "CS503", time: "09:01 AM", status: "Present", classroom: "A-205", markedBy: "Face recognition" },
];

export const weeklyAttendance = [
  { day: "Mon", present: 91, absent: 9 },
  { day: "Tue", present: 94, absent: 6 },
  { day: "Wed", present: 89, absent: 11 },
  { day: "Thu", present: 96, absent: 4 },
  { day: "Fri", present: 92, absent: 8 },
];

export const departmentAttendance = [
  { department: "CSE", attendance: 92 },
  { department: "ECE", attendance: 89 },
  { department: "ME", attendance: 84 },
  { department: "CE", attendance: 87 },
  { department: "EEE", attendance: 91 },
];

export const subjectPerformance = [
  { code: "CS501", name: "Data Structures & Algorithms", attended: 42, total: 45, percentage: 93, teacher: "Prof. Arjun Rao", color: "var(--primary)" },
  { code: "CS502", name: "Database Management Systems", attended: 38, total: 42, percentage: 90, teacher: "Prof. Arjun Rao", color: "var(--success)" },
  { code: "CS503", name: "Computer Networks", attended: 35, total: 40, percentage: 88, teacher: "Dr. Nandini Shah", color: "var(--warning)" },
  { code: "CS504", name: "Operating Systems", attended: 39, total: 41, percentage: 95, teacher: "Dr. Nandini Shah", color: "var(--primary)" },
  { code: "MA501", name: "Discrete Mathematics", attended: 30, total: 38, percentage: 79, teacher: "Prof. Vikram Menon", color: "var(--destructive)" },
];

export const liveRecognizedSeed = [
  { studentId: "STU-002", time: "09:01:12 AM", confidence: 98.7, status: "Present" as AttendanceStatus },
  { studentId: "STU-006", time: "09:01:48 AM", confidence: 97.2, status: "Present" as AttendanceStatus },
  { studentId: "STU-001", time: "09:02:06 AM", confidence: 99.1, status: "Present" as AttendanceStatus },
];
