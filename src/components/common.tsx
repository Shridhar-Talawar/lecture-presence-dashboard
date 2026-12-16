import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, Search, type LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function PageHeader({ title, description, children }: { title: string; description: string; children?: ReactNode }) {
  return <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
    <div><h1 className="text-2xl font-bold text-foreground sm:text-[28px]">{title}</h1><p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p></div>
    {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
  </div>;
}

export function StatCard({ label, value, icon: Icon, trend, trendDirection = "up", helper, accent = false }: { label: string; value: string; icon: LucideIcon; trend?: string; trendDirection?: "up" | "down"; helper?: string; accent?: boolean }) {
  const TrendIcon = trendDirection === "up" ? ArrowUpRight : ArrowDownRight;
  return <Card className="p-5">
    <div className="flex items-start justify-between gap-3"><div><p className="text-sm font-medium text-muted-foreground">{label}</p><p className="mt-2 font-display text-[28px] font-bold tracking-tight">{value}</p></div><div className={cn("flex size-10 items-center justify-center rounded-lg", accent ? "bg-primary text-primary-foreground" : "bg-secondary text-primary")}><Icon className="size-5" /></div></div>
    {(trend || helper) && <div className="mt-3 flex items-center gap-1.5 text-xs">{trend && <span className={cn("flex items-center font-semibold", trendDirection === "up" ? "text-success-foreground" : "text-destructive")}><TrendIcon className="size-3.5" />{trend}</span>}<span className="text-muted-foreground">{helper}</span></div>}
  </Card>;
}

export function SearchInput({ value, onChange, placeholder = "Search…", className }: { value: string; onChange: (value: string) => void; placeholder?: string; className?: string }) {
  return <div className={cn("relative", className)}><Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" /><Input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className="pl-9" /></div>;
}

export function SectionHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <div className="flex items-start justify-between gap-3"><div><h2 className="font-display text-base font-bold">{title}</h2>{description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}</div>{action}</div>;
}

export function EmptyState({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) {
  return <div className="flex flex-col items-center justify-center px-6 py-14 text-center"><div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground"><Icon className="size-5" /></div><h3 className="font-display text-base font-bold">{title}</h3><p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p></div>;
}
