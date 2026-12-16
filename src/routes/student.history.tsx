import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Download, SearchX } from "lucide-react";
import { toast } from "sonner";
import { EmptyState, PageHeader, SearchInput, StatCard } from "@/components/common";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useApp } from "@/lib/store";
import { downloadCsv } from "@/lib/export";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/student/history")({ head: () => ({ meta: pageMeta("My Attendance History", "Search and filter your daily college attendance records by subject and status.") }), component: StudentHistory });

function StudentHistory() {
  const { attendance } = useApp();
  const [search, setSearch] = useState(""); const [status, setStatus] = useState("All statuses"); const [subject, setSubject] = useState("All subjects");
  const filtered = useMemo(() => attendance.filter((record) => `${record.subject} ${record.code} ${record.date}`.toLowerCase().includes(search.toLowerCase()) && (status === "All statuses" || record.status === status) && (subject === "All subjects" || record.code === subject)), [attendance, search, status, subject]);
  const present = attendance.filter((record) => record.status === "Present").length;
  return <><PageHeader title="My attendance history" description="A complete, transparent record of when and how your attendance was marked."><Button onClick={() => { downloadCsv("attendwise-my-attendance.csv", ["Date", "Subject", "Code", "Time", "Status", "Classroom", "Marked by"], filtered.map((record) => [record.date, record.subject, record.code, record.time, record.status, record.classroom, record.markedBy])); toast.success("Your attendance history was downloaded"); }}><Download />Download records</Button></PageHeader><div className="mb-6 grid gap-4 sm:grid-cols-3"><StatCard label="Present in recent records" value={String(present)} icon={CalendarDays} helper={`${attendance.length} records shown in this demo`} accent /><StatCard label="Late arrivals" value={String(attendance.filter((record) => record.status === "Late").length)} icon={CalendarDays} helper="Arrival after the class grace period" /><StatCard label="Absences" value={String(attendance.filter((record) => record.status === "Absent").length)} icon={CalendarDays} helper="Contact your teacher if incorrect" /></div><Card><div className="flex flex-col gap-3 border-b p-4 lg:flex-row"><SearchInput value={search} onChange={setSearch} placeholder="Search by subject or date…" className="flex-1" /><div className="flex flex-wrap gap-2"><Select value={subject} onChange={(event) => setSubject(event.target.value)}><option>All subjects</option>{Array.from(new Set(attendance.map((record) => record.code))).map((code) => <option key={code}>{code}</option>)}</Select><Select value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option>Present</option><option>Late</option><option>Absent</option><option>Needs Review</option></Select></div></div>{filtered.length ? <Table><TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Subject</TableHead><TableHead>Recognition time</TableHead><TableHead>Classroom</TableHead><TableHead>Marked by</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody>{filtered.map((record) => <TableRow key={record.id}><TableCell className="font-semibold whitespace-nowrap">{new Date(`${record.date}T12:00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</TableCell><TableCell><p className="font-semibold">{record.subject}</p><p className="mt-0.5 font-mono text-xs text-muted-foreground">{record.code}</p></TableCell><TableCell className="text-xs">{record.time}</TableCell><TableCell>{record.classroom}</TableCell><TableCell className="text-xs whitespace-nowrap">{record.markedBy}</TableCell><TableCell><StatusBadge status={record.status} /></TableCell></TableRow>)}</TableBody></Table> : <EmptyState icon={SearchX} title="No attendance records found" description="Try clearing a filter or searching for another subject." />}<div className="border-t px-4 py-3 text-xs text-muted-foreground">Showing {filtered.length} of {attendance.length} records · Report any discrepancy to your subject teacher.</div></Card></>;
}
