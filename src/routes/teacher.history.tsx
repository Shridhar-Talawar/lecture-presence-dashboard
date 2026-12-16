import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, History, SearchX } from "lucide-react";
import { toast } from "sonner";
import { EmptyState, PageHeader, SearchInput, StatCard } from "@/components/common";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { downloadCsv } from "@/lib/export";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/teacher/history")({ head: () => ({ meta: pageMeta("Teacher Attendance History", "Search previous attendance sessions, review attendance rates, and export teaching records.") }), component: TeacherHistory });

const sessions = [
  { id: 1, date: "2026-12-16", time: "09:00 AM", code: "CS501", subject: "Data Structures & Algorithms", className: "CSE 5A", present: 58, total: 64, status: "Needs Review" },
  { id: 2, date: "2026-12-15", time: "10:00 AM", code: "CS502", subject: "Database Management Systems", className: "CSE 5A", present: 60, total: 64, status: "Finalized" },
  { id: 3, date: "2026-12-14", time: "09:00 AM", code: "CS501", subject: "Data Structures & Algorithms", className: "CSE 5A", present: 59, total: 64, status: "Finalized" },
  { id: 4, date: "2026-12-11", time: "10:00 AM", code: "CS502L", subject: "Database Systems Lab", className: "CSE 5A", present: 61, total: 64, status: "Finalized" },
  { id: 5, date: "2026-12-10", time: "10:00 AM", code: "CS501", subject: "Data Structures & Algorithms", className: "CSE 5A", present: 57, total: 64, status: "Finalized" },
  { id: 6, date: "2026-12-09", time: "11:10 AM", code: "CS502", subject: "Database Management Systems", className: "CSE 5A", present: 60, total: 64, status: "Finalized" },
];

function TeacherHistory() {
  const [search, setSearch] = useState(""); const [subject, setSubject] = useState("All subjects");
  const filtered = useMemo(() => sessions.filter((session) => `${session.subject} ${session.className} ${session.date}`.toLowerCase().includes(search.toLowerCase()) && (subject === "All subjects" || session.code.startsWith(subject))), [search, subject]);
  const average = Math.round(sessions.reduce((sum, session) => sum + session.present / session.total * 100, 0) / sessions.length * 10) / 10;
  return <><PageHeader title="Attendance history" description="A searchable record of your previous classes and finalized attendance."><Button onClick={() => { downloadCsv("attendwise-teacher-history.csv", ["Date", "Time", "Code", "Subject", "Class", "Present", "Total", "Status"], filtered.map((session) => [session.date, session.time, session.code, session.subject, session.className, session.present, session.total, session.status])); toast.success("Attendance history downloaded"); }}><Download />Export history</Button></PageHeader><div className="mb-6 grid gap-4 sm:grid-cols-3"><StatCard label="Recorded sessions" value="38" icon={History} helper="Winter Semester 2026" /><StatCard label="Average attendance" value={`${average}%`} icon={History} helper="Across recent sessions" accent /><StatCard label="Awaiting review" value="1" icon={History} helper="This morning’s CS501 lecture" /></div><Card><div className="flex flex-col gap-3 border-b p-4 sm:flex-row"><SearchInput value={search} onChange={setSearch} placeholder="Search by date, class, or subject…" className="flex-1" /><Select value={subject} onChange={(event) => setSubject(event.target.value)}><option>All subjects</option><option>CS501</option><option>CS502</option></Select></div>{filtered.length ? <Table><TableHeader><TableRow><TableHead>Date & time</TableHead><TableHead>Subject</TableHead><TableHead>Class</TableHead><TableHead>Present</TableHead><TableHead>Attendance rate</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody>{filtered.map((session) => <TableRow key={session.id}><TableCell><p className="font-semibold whitespace-nowrap">{new Date(`${session.date}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p><p className="mt-0.5 text-xs text-muted-foreground">{session.time}</p></TableCell><TableCell><p className="font-semibold">{session.subject}</p><p className="mt-0.5 font-mono text-xs text-muted-foreground">{session.code}</p></TableCell><TableCell>{session.className}</TableCell><TableCell className="font-semibold">{session.present} / {session.total}</TableCell><TableCell className="font-bold text-success-foreground">{Math.round(session.present / session.total * 1000) / 10}%</TableCell><TableCell><StatusBadge status={session.status} /></TableCell></TableRow>)}</TableBody></Table> : <EmptyState icon={SearchX} title="No sessions found" description="Try another date, subject, or class filter." />}<div className="border-t px-4 py-3 text-xs text-muted-foreground">Showing {filtered.length} recent demo sessions</div></Card></>;
}
