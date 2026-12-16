import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Plus } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common";
import { ScheduleView } from "@/components/schedule-view";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input, Label, Select } from "@/components/ui/input";
import { weekSchedule, type ScheduleItem } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { hasRoomConflict } from "@/lib/rules";

export const Route = createFileRoute("/admin/timetable")({ head: () => ({ meta: pageMeta("Timetable Management", "Build and review weekly class schedules, rooms, labs, and teaching assignments.") }), component: TimetablePage });

function TimetablePage() {
  const [items, setItems] = useState<ScheduleItem[]>(weekSchedule);
  const [className, setClassName] = useState("All classes");
  const [open, setOpen] = useState(false); const [error, setError] = useState("");
  const [form, setForm] = useState({ day: "Monday", start: "13:00", end: "13:50", subject: "", code: "", className: "CSE 5A", room: "A-204", teacher: "Prof. Arjun Rao", type: "Lecture" as "Lecture" | "Lab" });
  const filtered = items.filter((item) => className === "All classes" || item.className === className);
  const save = (event: FormEvent) => { event.preventDefault(); if (!form.subject || !form.code) { setError("Enter a subject name and code."); return; } if (form.end <= form.start) { setError("End time must be later than the start time."); return; } const conflict = hasRoomConflict(items, form); if (conflict) { setError(`${form.room} already has a class overlapping this time on ${form.day}.`); return; } setItems((current) => [...current, { ...form, id: `SCH-${Date.now()}` }]); toast.success("Class added to the timetable"); setOpen(false); };
  return <>
    <PageHeader title="Timetable management" description="Plan weekly classes and avoid room conflicts across departments."><Select value={className} onChange={(event) => setClassName(event.target.value)}><option>All classes</option><option>CSE 5A</option><option>CSE 5B</option></Select><Button onClick={() => { setError(""); setOpen(true); }}><Plus />Schedule class</Button></PageHeader>
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3"><div className="flex items-center gap-2 text-sm font-semibold"><CalendarDays className="size-4 text-primary" />Winter Semester · 14–18 December 2026</div><div className="flex gap-4 text-xs text-muted-foreground"><span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-primary" />{filtered.length} scheduled sessions</span><span className="hidden sm:inline">Click a class for details</span></div></div>
    <ScheduleView items={filtered} onSelect={(item) => toast.info(`${item.subject} · ${item.teacher}`, { description: `${item.day}, ${item.start}–${item.end} in ${item.room}` })} />
    <Dialog open={open} onOpenChange={setOpen}><DialogContent><DialogHeader><DialogTitle>Schedule a class</DialogTitle><DialogDescription>Add a weekly session. Room conflicts are checked before saving.</DialogDescription></DialogHeader><form onSubmit={save}><div className="grid gap-4 sm:grid-cols-2"><div className="space-y-2 sm:col-span-2"><Label>Subject name</Label><Input value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} placeholder="Software Engineering" /></div><div className="space-y-2"><Label>Subject code</Label><Input value={form.code} onChange={(event) => setForm({ ...form, code: event.target.value })} placeholder="CS505" /></div><div className="space-y-2"><Label>Class</Label><Select className="w-full" value={form.className} onChange={(event) => setForm({ ...form, className: event.target.value })}><option>CSE 5A</option><option>CSE 5B</option></Select></div><div className="space-y-2"><Label>Day</Label><Select className="w-full" value={form.day} onChange={(event) => setForm({ ...form, day: event.target.value })}>{["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day) => <option key={day}>{day}</option>)}</Select></div><div className="space-y-2"><Label>Room</Label><Select className="w-full" value={form.room} onChange={(event) => setForm({ ...form, room: event.target.value })}><option>A-204</option><option>A-205</option><option>Lab-2</option><option>B-102</option></Select></div><div className="space-y-2"><Label>Starts</Label><Input type="time" value={form.start} onChange={(event) => setForm({ ...form, start: event.target.value })} /></div><div className="space-y-2"><Label>Ends</Label><Input type="time" value={form.end} onChange={(event) => setForm({ ...form, end: event.target.value })} /></div><div className="space-y-2"><Label>Teacher</Label><Select className="w-full" value={form.teacher} onChange={(event) => setForm({ ...form, teacher: event.target.value })}><option>Prof. Arjun Rao</option><option>Dr. Nandini Shah</option><option>Prof. Vikram Menon</option></Select></div><div className="space-y-2"><Label>Session type</Label><Select className="w-full" value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value as "Lecture" | "Lab" })}><option>Lecture</option><option>Lab</option></Select></div></div>{error && <p role="alert" className="mt-4 rounded-lg bg-danger-soft p-3 text-sm text-destructive">{error}</p>}<DialogFooter><Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button type="submit">Add to timetable</Button></DialogFooter></form></DialogContent></Dialog>
  </>;
}
