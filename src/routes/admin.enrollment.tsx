import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Camera, Check, CheckCircle2, RotateCcw, ScanFace, SearchX, ShieldCheck, UserRoundCheck } from "lucide-react";
import { toast } from "sonner";
import { CameraFeed } from "@/components/camera-feed";
import { EmptyState, PageHeader, SearchInput, StatCard } from "@/components/common";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Select } from "@/components/ui/input";
import { useApp } from "@/lib/store";
import type { Student } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/enrollment")({ head: () => ({ meta: pageMeta("Face Enrollment", "Enroll student faces with guided camera capture and review campus enrollment readiness.") }), component: EnrollmentPage });

function EnrollmentPage() {
  const { students, setStudents } = useApp();
  const [search, setSearch] = useState(""); const [filter, setFilter] = useState("All students");
  const [selected, setSelected] = useState<Student | null>(null); const [captures, setCaptures] = useState(0); const [saving, setSaving] = useState(false);
  const filtered = useMemo(() => students.filter((student) => `${student.name} ${student.rollNo}`.toLowerCase().includes(search.toLowerCase()) && (filter === "All students" || (filter === "Enrolled" ? student.faceEnrolled : !student.faceEnrolled))), [students, search, filter]);
  const enrolled = students.filter((student) => student.faceEnrolled).length;
  const openEnrollment = (student: Student) => { setSelected(student); setCaptures(0); };
  const finish = () => {
    if (!selected || captures < 3) return;
    setSaving(true);
    window.setTimeout(() => { setStudents((items) => items.map((student) => student.id === selected.id ? { ...student, faceEnrolled: true } : student)); toast.success(`${selected.name} is now enrolled`, { description: "Three demo face samples were saved on this device." }); setSaving(false); setSelected(null); }, 600);
  };
  return <>
    <PageHeader title="Face enrollment" description="Register and maintain the face profiles used for secure classroom attendance." />
    <div className="grid gap-4 sm:grid-cols-3"><StatCard label="Enrollment complete" value={`${enrolled} students`} icon={UserRoundCheck} helper={`${students.length ? Math.round(enrolled / students.length * 100) : 0}% of the demo directory`} /><StatCard label="Pending enrollment" value={`${students.length - enrolled} students`} icon={ScanFace} helper="Ready for guided capture" accent /><StatCard label="Sample quality" value="98.7%" icon={ShieldCheck} helper="Average recognition confidence" /></div>
    <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_320px]">
      <Card><div className="flex flex-col gap-3 border-b p-4 sm:flex-row"><SearchInput value={search} onChange={setSearch} placeholder="Find a student by name or roll number…" className="flex-1" /><Select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All students</option><option>Pending</option><option>Enrolled</option></Select></div>{filtered.length ? <div className="divide-y divide-border">{filtered.map((student) => <div key={student.id} className="flex flex-col gap-4 p-4 transition hover:bg-muted/30 sm:flex-row sm:items-center"><div className="flex min-w-0 flex-1 items-center gap-3"><Avatar name={student.name} size="lg" /><div className="min-w-0"><p className="truncate font-semibold">{student.name}</p><p className="mt-0.5 text-xs text-muted-foreground">{student.rollNo} · {student.department} {student.semester}{student.section}</p></div></div><StatusBadge status={student.faceEnrolled ? "Enrolled" : "Pending"} /><Button variant={student.faceEnrolled ? "outline" : "default"} size="sm" onClick={() => openEnrollment(student)}>{student.faceEnrolled ? <><RotateCcw />Re-enroll</> : <><Camera />Start enrollment</>}</Button></div>)}</div> : <EmptyState icon={SearchX} title="No students found" description="Try changing the name search or enrollment filter." />}</Card>
      <div className="space-y-6"><Card><CardHeader><h2 className="text-base font-bold">A reliable face profile</h2><p className="text-sm leading-relaxed text-muted-foreground">Three angles help the recognizer work in different classroom conditions.</p></CardHeader><CardContent className="space-y-4">{[{ number: "01", title: "Look straight ahead", text: "Keep your face centered with even lighting." }, { number: "02", title: "Turn slightly left", text: "A small turn is enough; keep both eyes visible." }, { number: "03", title: "Turn slightly right", text: "Hold still until the sample is captured." }].map((step) => <div key={step.number} className="flex gap-3"><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-secondary font-mono text-xs font-bold text-primary">{step.number}</span><div><p className="text-sm font-semibold">{step.title}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{step.text}</p></div></div>)}</CardContent></Card><div className="rounded-xl border border-primary/15 bg-info-soft p-4"><div className="flex gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" /><div><p className="text-sm font-bold">Privacy by design</p><p className="mt-1 text-xs leading-5 text-muted-foreground">In production, face templates should be encrypted and never exposed as public photos. This demo stores only enrollment status.</p></div></div></div></div>
    </div>
    <Dialog open={Boolean(selected)} onOpenChange={(open) => { if (!open && !saving) setSelected(null); }}><DialogContent className="max-w-2xl"><DialogHeader><DialogTitle>Enroll {selected?.name}</DialogTitle><DialogDescription>{selected?.rollNo} · Capture three clear poses to create the demo face profile.</DialogDescription></DialogHeader><CameraFeed active={Boolean(selected)} scanning={captures < 3} /><div className="mt-5"><div className="mb-2 flex items-center justify-between text-xs"><span className="font-semibold">Capture progress</span><span className="text-muted-foreground">{captures} of 3 samples</span></div><Progress value={captures / 3 * 100} /></div><div className="mt-4 grid grid-cols-3 gap-2">{["Front", "Left", "Right"].map((pose, index) => <div key={pose} className={cn("flex items-center justify-center gap-2 rounded-lg border px-2 py-2.5 text-xs font-semibold", index < captures ? "border-success/30 bg-success-soft text-success-foreground" : index === captures ? "border-primary/30 bg-secondary text-primary" : "bg-muted text-muted-foreground")}>{index < captures ? <Check className="size-3.5" /> : <span className="size-3.5" />}{pose}</div>)}</div>{captures === 3 && <div className="mt-4 flex items-center gap-2 rounded-lg bg-success-soft p-3 text-sm font-medium text-success-foreground"><CheckCircle2 className="size-4" />All samples captured. The profile is ready to save.</div>}<DialogFooter><Button variant="outline" onClick={() => setSelected(null)} disabled={saving}>Cancel</Button>{captures < 3 ? <Button onClick={() => setCaptures((value) => value + 1)}><Camera />Capture {["front pose", "left pose", "right pose"][captures]}</Button> : <Button onClick={finish} disabled={saving}>{saving ? "Saving profile…" : <><Check />Save enrollment</>}</Button>}</DialogFooter></DialogContent></Dialog>
  </>;
}
