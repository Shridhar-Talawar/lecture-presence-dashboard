import { useState } from "react";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ScheduleItem } from "@/lib/data";
import { cn } from "@/lib/utils";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const dates: Record<string, string> = { Monday: "14 Dec", Tuesday: "15 Dec", Wednesday: "16 Dec", Thursday: "17 Dec", Friday: "18 Dec" };

export function ScheduleView({ items, onSelect }: { items: ScheduleItem[]; onSelect?: (item: ScheduleItem) => void }) {
  const [mobileDay, setMobileDay] = useState("Wednesday");
  return <>
    <div className="mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">{days.map((day) => <Button key={day} variant={mobileDay === day ? "default" : "outline"} size="sm" onClick={() => setMobileDay(day)}>{day.slice(0, 3)}</Button>)}</div>
    <div className="hidden grid-cols-5 gap-3 lg:grid">{days.map((day) => <DayColumn key={day} day={day} items={items.filter((item) => item.day === day)} onSelect={onSelect} />)}</div>
    <div className="lg:hidden"><DayColumn day={mobileDay} items={items.filter((item) => item.day === mobileDay)} onSelect={onSelect} /></div>
  </>;
}

function DayColumn({ day, items, onSelect }: { day: string; items: ScheduleItem[]; onSelect?: ((item: ScheduleItem) => void) | undefined }) {
  const today = day === "Wednesday";
  return <div className={cn("min-w-0 rounded-xl border bg-muted/30 p-2.5", today ? "border-primary/30" : "border-border")}><div className={cn("mb-3 rounded-lg px-3 py-2.5", today ? "bg-sidebar text-sidebar-foreground" : "bg-card")}><div className="flex items-center justify-between"><p className="text-sm font-bold">{day}</p>{today && <Badge className="bg-sidebar-accent text-sidebar-foreground">Today</Badge>}</div><p className={cn("mt-0.5 text-xs", today ? "text-sidebar-muted" : "text-muted-foreground")}>{dates[day]} · {items.length} {items.length === 1 ? "class" : "classes"}</p></div><div className="space-y-2.5">{items.length ? items.sort((a, b) => a.start.localeCompare(b.start)).map((item) => <button key={item.id} onClick={() => onSelect?.(item)} className={cn("w-full rounded-lg border border-border bg-card p-3 text-left shadow-sm transition", onSelect ? "cursor-pointer hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md" : "cursor-default")}><div className="flex items-center justify-between gap-2"><Badge variant={item.type === "Lab" ? "warning" : "default"}>{item.type ?? "Lecture"}</Badge><span className="font-mono text-[10px] font-semibold text-muted-foreground">{item.code}</span></div><p className="mt-3 line-clamp-2 min-h-10 text-sm leading-5 font-bold">{item.subject}</p><div className="mt-3 space-y-1.5 text-xs text-muted-foreground"><p className="flex items-center gap-1.5"><Clock3 className="size-3.5" />{item.start} – {item.end}</p><p className="flex items-center gap-1.5"><MapPin className="size-3.5" />{item.room} · {item.className}</p></div></button>) : <div className="flex min-h-40 flex-col items-center justify-center text-center text-muted-foreground"><CalendarDays className="mb-2 size-5" /><p className="text-xs">No classes scheduled</p></div>}</div></div>;
}
