import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { AlertTriangle, Check, CheckCheck, ClipboardCheck, Download, Save } from "lucide-react";
import { toast } from "sonner";
import { PageHeader, SearchInput } from "@/components/common";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useApp } from "@/lib/store";
import type { AttendanceStatus } from "@/lib/data";
import { downloadCsv } from "@/lib/export";
import { pageMeta } from "@/lib/seo";
import { canFinalizeAttendance } from "@/lib/rules";

export const Route = createFileRoute("/teacher/review")({ head: () => ({ meta: pageMeta("Review & Finalize Attendance", "Correct recognized attendance statuses, resolve flagged records, and finalize the class session.") }), component: ReviewPage });
type ReviewRow = { id: string; status: AttendanceStatus; confidence: number; time: string };

function ReviewPage() {
  const { students, setAttendance } = useApp();
  const classStudents = useMemo(() => students.filter((student) => student.department === "Computer Science").slice(0, 8), [students]);
  const [rows, setRows] = useState<ReviewRow[]>(() => classStudents.map((student, index) => ({ id: student.id, status: index === 3 || index === 6 ? "Needs Review" : index === 4 ? "Absent" : index === 5 ? "Late" : "Present", confidence: index === 3 ? 62.4 : index === 6 ? 71.8 : Number((99.1 - index * 0.6).toFixed(1)), time: index === 4 ? "—" : `09:0${Math.min(index, 8)} AM` })));
  const [search, setSearch] = useState(""); const [finalized, setFinalized] = useState(false);
  const filtered = rows.filter((row) => students.find((student) => student.id === row.id)?.name.toLowerCase().includes(search.toLowerCase()));
  const reviewCount = rows.filter((row) => row.status === "Needs Review").length;
  const update = (id: string, status: AttendanceStatus) => { setRows((items) => items.map((row) => row.id === id ? { ...row, status } : row)); setFinalized(false); };
  const finalize = () => {
    if (!canFinalizeAttendance(rows.map((row) => row.status))) { toast.error(`Resolve ${reviewCount} flagged ${reviewCount === 1 ? "record" : "records"} first`, { description: "Choose Present, Late, or Absent for every needs-review row." }); return; }
    setFinalized(true);
    setAttendance((current) => [...rows.filter((row) => row.id === "STU-001").map((row) => ({ id: `ATT-${Date.now()}`, date: "2026-12-16", subject: "Data Structures & Algorithms", code: "CS501", time: row.time, status: row.status, classroom: "A-204", markedBy: "Prof. Arjun Rao" })), ...current]);
    toast.success("Attendance finalized", { description: `${rows.length} demo records saved. Student dashboards now reflect eligible updates.` });
  };
  return <>
    <PageHeader title="Review & finalize" description="CS501 · CSE 5A · Wednesday, 16 December, 09:00–09:50 AM"><Button variant="outline" onClick={() => { downloadCsv("attendwise-review.csv", ["Student", "Status", "Confidence", "Time"], rows.map((row) => [students.find((student) => student.id === row.id)?.name ?? row.id, row.status, row.confidence, row.time])); toast.success("Review sheet downloaded"); }}><Download />Export</Button><Button onClick={finalize} disabled={finalized}>{finalized ? <><Check />Finalized</> : <><Save />Finalize attendance</>}</Button></PageHeader>
    <div className="mb-5 grid gap-4 sm:grid-cols-4">{(["Present", "Late", "Absent", "Needs Review"] as AttendanceStatus[]).map((status) => <Card key={status} className="p-4"><div className="flex items-center justify-between"><StatusBadge status={status} /><span className="text-2xl font-bold">{rows.filter((row) => row.status === status).length}</span></div></Card>)}</div>
    {reviewCount > 0 && <div className="mb-5 flex flex-col gap-3 rounded-xl border border-warning/25 bg-warning-soft p-4 sm:flex-row sm:items-center"><AlertTriangle className="size-5 shrink-0 text-warning-foreground" /><div className="flex-1"><p className="text-sm font-bold text-warning-foreground">{reviewCount} recognition records need your attention</p><p className="mt-1 text-xs text-muted-foreground">Low-confidence matches must be manually resolved before finalization.</p></div><Button variant="outline" size="sm" onClick={() => setRows((items) => items.map((row) => row.status === "Needs Review" ? { ...row, status: "Present" } : row))}><CheckCheck />Confirm flagged as present</Button></div>}
    {finalized && <div className="mb-5 flex items-center gap-3 rounded-xl border border-success/25 bg-success-soft p-4 text-success-foreground"><Check className="size-5" /><div><p className="text-sm font-bold">Attendance is finalized</p><p className="mt-1 text-xs opacity-80">You can still change a status to reopen and save the session again.</p></div></div>}
    <Card><div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center"><SearchInput value={search} onChange={setSearch} placeholder="Find a student…" className="flex-1" /><Button variant="secondary" size="sm" onClick={() => { setRows((items) => items.map((row) => ({ ...row, status: "Present" }))); setFinalized(false); }}><CheckCheck />Mark everyone present</Button></div><Table><TableHeader><TableRow><TableHead>Student</TableHead><TableHead>Recognition time</TableHead><TableHead>Confidence</TableHead><TableHead>Current status</TableHead><TableHead>Correct attendance</TableHead></TableRow></TableHeader><TableBody>{filtered.map((row) => { const student = students.find((item) => item.id === row.id); if (!student) return null; return <TableRow key={row.id} className={row.status === "Needs Review" ? "bg-warning-soft/40" : undefined}><TableCell><div className="flex items-center gap-3"><Avatar name={student.name} /><div><p className="font-semibold whitespace-nowrap">{student.name}</p><p className="mt-0.5 text-xs text-muted-foreground">{student.rollNo}</p></div></div></TableCell><TableCell className="text-xs">{row.time}</TableCell><TableCell><span className={row.confidence < 75 ? "font-bold text-warning-foreground" : "font-semibold text-success-foreground"}>{row.confidence}%</span>{row.confidence < 75 && <p className="mt-0.5 text-[10px] text-muted-foreground">Low confidence</p>}</TableCell><TableCell><StatusBadge status={row.status} /></TableCell><TableCell><Select value={row.status} onChange={(event) => update(row.id, event.target.value as AttendanceStatus)} aria-label={`Attendance for ${student.name}`}><option>Present</option><option>Late</option><option>Absent</option><option>Needs Review</option></Select></TableCell></TableRow>; })}</TableBody></Table><div className="flex flex-col gap-3 border-t p-4 sm:flex-row sm:items-center sm:justify-between"><p className="flex items-center gap-2 text-xs text-muted-foreground"><ClipboardCheck className="size-4" />{rows.length} demo students · Changes remain on this device</p><Button onClick={finalize} disabled={finalized}><Save />{finalized ? "Attendance saved" : "Save & finalize"}</Button></div></Card>
  </>;
}
