import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { demoAccounts, initialAttendance, initialClasses, initialClassrooms, initialStudents, initialSubjects, initialTeachers, type AttendanceRecord, type ClassGroup, type Classroom, type Role, type Student, type Subject, type Teacher } from "@/lib/data";

interface Session { role: Role; name: string; email: string }
interface AppContextValue {
  session: Session | null;
  hydrated: boolean;
  login: (email: string, password: string) => Session | null;
  loginAs: (role: Role) => Session;
  logout: () => void;
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
  classes: ClassGroup[];
  setClasses: React.Dispatch<React.SetStateAction<ClassGroup[]>>;
  rooms: Classroom[];
  setRooms: React.Dispatch<React.SetStateAction<Classroom[]>>;
  attendance: AttendanceRecord[];
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
}

const AppContext = createContext<AppContextValue | null>(null);
const STORAGE_KEY = "attendwise-demo-v1";

interface SavedState { session: Session | null; students: Student[]; teachers: Teacher[]; subjects: Subject[]; classes: ClassGroup[]; rooms: Classroom[]; attendance: AttendanceRecord[] }

export function AppProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [students, setStudents] = useState(initialStudents);
  const [teachers, setTeachers] = useState(initialTeachers);
  const [subjects, setSubjects] = useState(initialSubjects);
  const [classes, setClasses] = useState(initialClasses);
  const [rooms, setRooms] = useState(initialClassrooms);
  const [attendance, setAttendance] = useState(initialAttendance);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<SavedState>;
        if (saved.session) setSession(saved.session);
        if (saved.students) setStudents(saved.students);
        if (saved.teachers) setTeachers(saved.teachers);
        if (saved.subjects) setSubjects(saved.subjects);
        if (saved.classes) setClasses(saved.classes);
        if (saved.rooms) setRooms(saved.rooms);
        if (saved.attendance) setAttendance(saved.attendance);
      }
    } catch { /* A fresh demo state is used when saved data is invalid. */ }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const state: SavedState = { session, students, teachers, subjects, classes, rooms, attendance };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [hydrated, session, students, teachers, subjects, classes, rooms, attendance]);

  const value = useMemo<AppContextValue>(() => ({
    session, hydrated, students, setStudents, teachers, setTeachers, subjects, setSubjects, classes, setClasses, rooms, setRooms, attendance, setAttendance,
    login: (email, password) => {
      const match = (Object.entries(demoAccounts) as [Role, (typeof demoAccounts)[Role]][]).find(([, account]) => account.email.toLowerCase() === email.trim().toLowerCase() && account.password === password);
      if (!match) return null;
      const next = { role: match[0], name: match[1].name, email: match[1].email };
      setSession(next);
      return next;
    },
    loginAs: (role) => {
      const account = demoAccounts[role];
      const next = { role, name: account.name, email: account.email };
      setSession(next);
      return next;
    },
    logout: () => setSession(null),
  }), [session, hydrated, students, teachers, subjects, classes, rooms, attendance]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}

export const roleHome: Record<Role, string> = { admin: "/admin", teacher: "/teacher", student: "/student" };
