import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, CheckCircle2, CircleStop, Clock3, Play, ScanFace, ShieldCheck, UsersRound } from "lucide-react";
import { toast } from "sonner";
import { CameraFeed } from "@/components/camera-feed";
import { PageHeader, SectionHeading } from "@/components/common";
import { Avatar } from "@/components/ui/avatar";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useApp } from "@/lib/store";
import type { AttendanceStatus } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/teacher/live")({ head: () => ({ meta: pageMeta("Live Attendance", "Run a live classroom attendance session with camera preview and simulated face recognition.") }), component: LiveAttendance });

type Recognized = { studentId: string; time: string; confidence: number; status: AttendanceStatus };

function LiveAttendance() {
  const { students } = useApp();
  const [session, setSession] = useState<"setup" | "active" | "ended">("setup");
  const [recognized, setRecognized] = useState<Recognized[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const cursor = useRef(0);
  const candidates = students.filter((student) => student.department === "Computer Science" && student.status === "Active").slice(0, 8);
  useEffect(() => {
    if (session !== "active") return;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    const recognition = window.setInterval(() => {
      const student = candidates[cursor.current];
      if (!student) { window.clearInterval(recognition); return; }
      const index = cursor.current;
      cursor.current += 1;
      const record: Recognized = { studentId: student.id, time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" }), confidence: Number((99.2 - index * 0.55).toFixed(1)), status: index === 6 ? "Late" : "Present" };
      setRecognized((items) => [record, ...items]);
    }, 1400);
    return () => { window.clearInterval(timer); window.clearInterval(recognition); };
  }, [session]);
  const start = () => { cursor.current = 0; setRecognized([]); setElapsed(0); setSession("active"); toast.success("Live attendance started", { description: "Recognition is simulated in this demo; use your camera for a live preview." }); };
  const end = () => { setSession("ended"); toast.info("Recognition stopped", { description: "Review the recognized records before finalizing attendance." }); };
  const present = recognized.filter((item) => item.status === "Present").length;
  const late = recognized.filter((item) => item.status === "Late").length;
  const minutes = String(Math.floor(elapsed / 60)).padStart(2, "0"); const seconds = String(elapsed % 60).padStart(2, "0");
  return <>
    <PageHeader title="Live attendance" description="CS501 · Data Structures & Algorithms · CSE 5A"><Badge variant={session === "active" ? "success" : session === "ended" ? "warning" : "outline"} className="h-8 px-3"><span className={cn("size-2 rounded-full bg-current", session === "active" && "animate-pulse-soft")} />{session === "active" ? "Session live" : session === "ended" ? "Ready for review" : "Session setup"}</Badge></PageHeader>
    <div className="mb-5 grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-3"><div className="space-y-1.5"><label className="text-xs font-semibold text-muted-foreground">Class</label><Select className="w-full" disabled={session !== "setup"}><option>CSE 5A · 64 students</option></Select></div><div className="space-y-1.5"><label className="text-xs font-semibold text-muted-foreground">Subject</label><Select className="w-full" disabled={session !== "setup"}><option>CS501 · Data Structures & Algorithms</option></Select></div><div className="space-y-1.5"><label className="text-xs font-semibold text-muted-foreground">Classroom & camera</label><Select className="w-full" disabled={session !== "setup"}><option>A-204 · CAM-A204-01</option></Select></div></div>
    <div className="grid gap-6 xl:grid-cols-[1.55fr_1fr]"><div className="space-y-6"><Card className="p-4 sm:p-5"><CameraFeed active={session === "active"} scanning={session === "active"} /><div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-sm font-bold">Classroom A-204</p><p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground"><ShieldCheck className="size-3.5 text-success" />Recognition simulation · No face images are stored</p></div>{session === "setup" ? <Button size="lg" onClick={start}><Play />Start recognition</Button> : session === "active" ? <Button size="lg" variant="destructive" onClick={end}><CircleStop />Stop session</Button> : <Button size="lg" asChild><Link to="/teacher/review">Review attendance<ArrowRight /></Link></Button>}</div></Card>
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4"><Card className="p-4"><p className="text-xs text-muted-foreground">Recognized</p><p className="mt-1 text-2xl font-bold">{recognized.length}<span className="text-sm font-medium text-muted-foreground"> / 64</span></p></Card><Card className="p-4"><p className="text-xs text-muted-foreground">Present</p><p className="mt-1 text-2xl font-bold text-success-foreground">{present}</p></Card><Card className="p-4"><p className="text-xs text-muted-foreground">Late</p><p className="mt-1 text-2xl font-bold text-warning-foreground">{late}</p></Card><Card className="p-4"><p className="text-xs text-muted-foreground">Elapsed</p><p className="mt-1 font-mono text-2xl font-bold">{minutes}:{seconds}</p></Card></div>
    {session === "ended" && <div className="flex flex-col gap-3 rounded-xl border border-warning/25 bg-warning-soft p-4 sm:flex-row sm:items-center"><AlertTriangle className="size-5 shrink-0 text-warning-foreground" /><div className="flex-1"><p className="text-sm font-bold text-warning-foreground">Session ready to finalize</p><p className="mt-1 text-xs text-muted-foreground">Check late arrivals and any unrecognized students before saving.</p></div><Button variant="outline" asChild><Link to="/teacher/review">Open review<ArrowRight /></Link></Button></div>}</div>
    <Card className="overflow-hidden"><CardHeader className="pb-3"><SectionHeading title="Recognized students" description={session === "active" ? "New matches appear here automatically" : "Start a session to begin recognition"} action={session === "active" ? <Badge variant="success"><ScanFace className="size-3" />Scanning</Badge> : undefined} /></CardHeader><CardContent><div className="mb-4"><div className="mb-2 flex justify-between text-xs"><span className="text-muted-foreground">Class completion</span><span className="font-semibold">{Math.round(recognized.length / 64 * 100)}%</span></div><Progress value={recognized.length / 64 * 100} /></div><div className="max-h-[480px] space-y-2 overflow-y-auto pr-1 scrollbar-subtle">{recognized.length ? recognized.map((record) => { const student = students.find((item) => item.id === record.studentId); if (!student) return null; return <div key={record.studentId} className="rounded-lg border bg-card p-3"><div className="flex items-center gap-3"><Avatar name={student.name} /><div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{student.name}</p><p className="mt-0.5 text-[11px] text-muted-foreground">{student.rollNo}</p></div><StatusBadge status={record.status} /></div><div className="mt-2 flex justify-between border-t pt-2 text-[10px] text-muted-foreground"><span className="flex items-center gap-1"><Clock3 className="size-3" />{record.time}</span><span>{record.confidence}% confidence</span></div></div>; }) : <div className="flex min-h-64 flex-col items-center justify-center text-center"><div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground"><UsersRound className="size-5" /></div><p className="mt-3 text-sm font-semibold">No students recognized yet</p><p className="mt-1 max-w-48 text-xs leading-5 text-muted-foreground">Matches will appear here once the demo session starts.</p></div>}</div></CardContent></Card></div>
    {recognized.length > 0 && <Card className="mt-6 xl:hidden"><Table><TableHeader><TableRow><TableHead>Student</TableHead><TableHead>Status</TableHead></TableRow></TableHeader><TableBody>{recognized.map((record) => <TableRow key={record.studentId}><TableCell>{students.find((student) => student.id === record.studentId)?.name}</TableCell><TableCell><StatusBadge status={record.status} /></TableCell></TableRow>)}</TableBody></Table></Card>}
    <p className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground"><CheckCircle2 className="size-3.5" />This interactive preview simulates recognition; it does not identify real people.</p>
  </>;
}
