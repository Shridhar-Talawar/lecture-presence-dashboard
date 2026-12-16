import { useEffect, useRef, useState } from "react";
import { Camera, CameraOff, Loader2, ScanFace } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CameraFeed({ active, scanning = false, className, onStatusChange }: { active: boolean; scanning?: boolean; className?: string; onStatusChange?: (status: "camera" | "demo" | "requesting") => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [mode, setMode] = useState<"idle" | "requesting" | "camera" | "demo">("idle");

  useEffect(() => {
    if (!active) { streamRef.current?.getTracks().forEach((track) => track.stop()); streamRef.current = null; setMode("idle"); return; }
    let cancelled = false;
    setMode("requesting"); onStatusChange?.("requesting");
    if (!navigator.mediaDevices?.getUserMedia) { setMode("demo"); onStatusChange?.("demo"); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false }).then((stream) => {
      if (cancelled) { stream.getTracks().forEach((track) => track.stop()); return; }
      streamRef.current = stream;
      if (videoRef.current) { videoRef.current.srcObject = stream; void videoRef.current.play(); }
      setMode("camera"); onStatusChange?.("camera");
    }).catch(() => { if (!cancelled) { setMode("demo"); onStatusChange?.("demo"); } });
    return () => { cancelled = true; streamRef.current?.getTracks().forEach((track) => track.stop()); streamRef.current = null; };
  }, [active, onStatusChange]);

  return <div className={cn("relative aspect-video overflow-hidden rounded-xl bg-sidebar", className)}>
    <video ref={videoRef} muted playsInline className={cn("size-full object-cover", mode === "camera" ? "opacity-100" : "opacity-0")} aria-label="Camera preview" />
    {mode !== "camera" && <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"><div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(var(--sidebar-border) 1px, transparent 1px), linear-gradient(90deg, var(--sidebar-border) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />{mode === "requesting" ? <><Loader2 className="size-8 animate-spin text-sidebar-primary" /><p className="mt-3 text-sm font-semibold text-sidebar-foreground">Requesting camera access…</p><p className="mt-1 text-xs text-sidebar-muted">Allow access in your browser to use a live preview</p></> : mode === "demo" ? <><div className="relative flex size-24 items-center justify-center rounded-full border border-sidebar-border bg-sidebar-accent"><ScanFace className="size-11 text-sidebar-primary" />{scanning && <span className="absolute inset-0 animate-pulse rounded-full border-2 border-sidebar-primary" />}</div><p className="mt-4 text-sm font-semibold text-sidebar-foreground">Demo camera preview</p><p className="mt-1 max-w-xs px-5 text-center text-xs leading-5 text-sidebar-muted">Camera access wasn’t available, so the recognition workflow is running in simulation.</p></> : <><CameraOff className="size-8 text-sidebar-muted" /><p className="mt-3 text-sm font-semibold text-sidebar-foreground">Camera is off</p><p className="mt-1 text-xs text-sidebar-muted">Start the session to open the classroom preview</p></>}</div>}
    {active && mode === "camera" && <><div className="pointer-events-none absolute inset-8 rounded-lg border border-sidebar-primary/60"><span className="absolute -top-px -left-px size-6 border-t-2 border-l-2 border-sidebar-primary" /><span className="absolute -top-px -right-px size-6 border-t-2 border-r-2 border-sidebar-primary" /><span className="absolute -bottom-px -left-px size-6 border-b-2 border-l-2 border-sidebar-primary" /><span className="absolute -right-px -bottom-px size-6 border-r-2 border-b-2 border-sidebar-primary" /></div>{scanning && <div className="pointer-events-none absolute top-16 right-12 left-12 h-0.5 animate-scan-line bg-sidebar-primary shadow-[0_0_12px_var(--sidebar-primary)]" />}</>}
    <div className="absolute top-3 left-3 flex items-center gap-2 rounded-md bg-sidebar/85 px-2.5 py-1.5 text-[10px] font-semibold text-sidebar-foreground backdrop-blur"><span className={cn("size-1.5 rounded-full", active ? "animate-pulse-soft bg-destructive" : "bg-sidebar-muted")} />{active ? "LIVE" : "STANDBY"} · A-204</div>
    {active && <div className="absolute right-3 bottom-3 rounded-md bg-sidebar/85 px-2.5 py-1.5 text-[10px] font-medium text-sidebar-muted backdrop-blur"><Camera className="mr-1 inline size-3" />{mode === "camera" ? "Device camera" : "Simulated feed"}</div>}
  </div>;
}
