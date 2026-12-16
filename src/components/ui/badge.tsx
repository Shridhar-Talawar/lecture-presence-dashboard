import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap", {
  variants: {
    variant: {
      default: "bg-secondary text-secondary-foreground",
      success: "bg-success-soft text-success-foreground",
      warning: "bg-warning-soft text-warning-foreground",
      destructive: "bg-danger-soft text-destructive",
      outline: "border border-border bg-card text-muted-foreground",
      navy: "bg-sidebar text-sidebar-foreground",
    },
  },
  defaultVariants: { variant: "default" },
});

export function Badge({ className, variant, ...props }: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase();
  const variant = ["present", "active", "online", "enrolled", "finalized", "connected"].some((s) => normalized.includes(s)) ? "success" : ["late", "review", "pending", "maintenance"].some((s) => normalized.includes(s)) ? "warning" : ["absent", "offline", "inactive", "disabled"].some((s) => normalized.includes(s)) ? "destructive" : "default";
  return <Badge variant={variant}><span className="size-1.5 rounded-full bg-current opacity-70" />{status}</Badge>;
}
