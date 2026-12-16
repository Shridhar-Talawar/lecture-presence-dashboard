import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Download } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/common";
import { ScheduleView } from "@/components/schedule-view";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { weekSchedule } from "@/lib/data";
import { downloadCsv } from "@/lib/export";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/teacher/timetable")({ head: () => ({ meta: pageMeta("My Timetable", "Review your weekly lectures, labs, classrooms, and assigned class groups.") }), component: MyTimetable });

function MyTimetable() {
  const items = weekSchedule.filter((item) => item.teacher === "Prof. Arjun Rao");
  return <><PageHeader title="My timetable" description="Your teaching schedule for 14–18 December 2026, Winter Semester."><Button variant="outline" onClick={() => { downloadCsv("attendwise-my-timetable.csv", ["Day", "Start", "End", "Subject", "Code", "Class", "Room"], items.map((item) => [item.day, item.start, item.end, item.subject, item.code, item.className, item.room])); toast.success("Timetable downloaded"); }}><Download />Download schedule</Button></PageHeader><div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4"><div className="flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"><CalendarDays className="size-5" /></div><div><p className="text-sm font-bold">8 teaching sessions this week</p><p className="mt-0.5 text-xs text-muted-foreground">6 lectures · 2 labs · CSE 5A</p></div></div><div className="flex gap-2"><Badge>Lecture</Badge><Badge variant="warning">Lab</Badge></div></div><ScheduleView items={items} onSelect={(item) => toast.info(item.subject, { description: `${item.day}, ${item.start}–${item.end} · ${item.room} · ${item.className}` })} /></>;
}
