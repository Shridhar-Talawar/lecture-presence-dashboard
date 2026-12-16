import { cn } from "@/lib/utils";

export function Avatar({ name, className, size = "md" }: { name: string; className?: string; size?: "sm" | "md" | "lg" | "xl" }) {
  const initials = name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  return <div className={cn("flex shrink-0 items-center justify-center rounded-full bg-secondary font-bold text-primary ring-2 ring-card", size === "sm" && "size-7 text-[10px]", size === "md" && "size-9 text-xs", size === "lg" && "size-12 text-sm", size === "xl" && "size-20 text-xl", className)} aria-label={name}>{initials}</div>;
}
