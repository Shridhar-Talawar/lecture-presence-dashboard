import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check, Eye, EyeOff, GraduationCap, LockKeyhole, Mail, ScanFace, ShieldCheck, Sparkles, UsersRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { demoAccounts, type Role } from "@/lib/data";
import { useApp } from "@/lib/store";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({ meta: pageMeta("Sign in", "Sign in to AttendWise for secure, face recognition-based college attendance management.") }),
  component: LoginPage,
});

function LoginPage() {
  const { login, loginAs } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@attendwise.edu");
  const [password, setPassword] = useState("demo123");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const goToRole = (role: Role) => {
    if (role === "admin") navigate({ to: "/admin" });
    else if (role === "teacher") navigate({ to: "/teacher" });
    else navigate({ to: "/student" });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setError("");
    if (!email.trim() || !password) { setError("Enter your email and password to continue."); return; }
    setLoading(true);
    window.setTimeout(() => {
      const session = login(email, password);
      setLoading(false);
      if (!session) { setError("Those details don’t match a demo account. Try one of the accounts below."); return; }
      toast.success(`Welcome back, ${session.name.split(" ").slice(-1)[0]}!`);
      goToRole(session.role);
    }, 450);
  };

  const quickLogin = (role: Role) => {
    const account = demoAccounts[role];
    setEmail(account.email);
    setPassword(account.password);
    const session = loginAs(role);
    toast.success(`Opened the ${role} demo`);
    goToRole(session.role);
  };

  return <main className="grid min-h-screen bg-card lg:grid-cols-[1.05fr_0.95fr]">
    <section className="relative hidden overflow-hidden bg-sidebar p-12 text-sidebar-foreground lg:flex lg:flex-col lg:justify-between xl:p-16">
      <div className="absolute -top-32 -right-32 size-96 rounded-full border border-sidebar-border" /><div className="absolute -top-20 -right-20 size-72 rounded-full border border-sidebar-border" /><div className="absolute -bottom-44 -left-24 size-[420px] rounded-full bg-sidebar-primary/10 blur-2xl" />
      <div className="relative flex items-center gap-3"><div className="flex size-10 items-center justify-center rounded-xl bg-sidebar-primary"><ScanFace className="size-6" /></div><div><span className="font-display text-xl font-extrabold">AttendWise</span><p className="text-[10px] font-semibold tracking-[0.16em] text-sidebar-muted uppercase">Smart campus attendance</p></div></div>
      <div className="relative max-w-xl">
        <Badge className="mb-6 border border-sidebar-border bg-sidebar-accent text-sidebar-foreground"><Sparkles className="size-3" />Built for the modern campus</Badge>
        <h1 className="text-balance font-display text-5xl leading-[1.12] font-extrabold xl:text-[56px]">Every presence.<br /><span className="text-sidebar-primary">Effortlessly counted.</span></h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-sidebar-muted">Fast, secure face recognition that gives teachers more time to teach and students a clear view of their attendance.</p>
        <div className="mt-10 grid max-w-lg grid-cols-3 gap-5">{[{ value: "98.7%", label: "Recognition accuracy" }, { value: "< 2 sec", label: "Per student" }, { value: "100%", label: "Privacy focused" }].map((stat) => <div key={stat.label} className="border-l border-sidebar-border pl-4"><p className="font-display text-2xl font-bold">{stat.value}</p><p className="mt-1 text-xs leading-5 text-sidebar-muted">{stat.label}</p></div>)}</div>
      </div>
      <div className="relative flex items-center gap-2 text-xs text-sidebar-muted"><ShieldCheck className="size-4 text-success" />Secure campus access · Northbridge Institute of Technology</div>
    </section>
    <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12">
      <div className="w-full max-w-[430px]">
        <div className="mb-10 flex items-center gap-3 lg:hidden"><div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><ScanFace className="size-6" /></div><span className="font-display text-xl font-extrabold">AttendWise</span></div>
        <div className="mb-8"><p className="mb-2 text-sm font-semibold text-primary">Welcome to AttendWise</p><h2 className="font-display text-3xl font-extrabold tracking-tight">Sign in to your portal</h2><p className="mt-2 text-sm leading-relaxed text-muted-foreground">One secure place for your classes, attendance, and insights.</p></div>
        <form onSubmit={submit} className="space-y-5" noValidate>
          <div className="space-y-2"><Label htmlFor="email">College email</Label><div className="relative"><Mail className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" /><Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-11 pl-10" autoComplete="email" /></div></div>
          <div className="space-y-2"><div className="flex items-center justify-between"><Label htmlFor="password">Password</Label><button type="button" onClick={() => navigate({ to: "/forgot-password" })} className="cursor-pointer text-xs font-semibold text-primary hover:underline">Forgot password?</button></div><div className="relative"><LockKeyhole className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" /><Input id="password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} className="h-11 px-10" autoComplete="current-password" /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground">{showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}</button></div></div>
          <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-muted-foreground"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="size-4 accent-primary" />Keep me signed in on this device</label>
          {error && <div role="alert" className="rounded-lg bg-danger-soft px-3 py-2.5 text-sm font-medium text-destructive">{error}</div>}
          <Button type="submit" size="lg" className="w-full" disabled={loading}>{loading ? <><span className="size-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />Signing in…</> : <>Sign in securely<ArrowRight /></>}</Button>
        </form>
        <div className="my-7 flex items-center gap-3"><div className="h-px flex-1 bg-border" /><span className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">Explore a demo role</span><div className="h-px flex-1 bg-border" /></div>
        <div className="grid grid-cols-3 gap-2">{([{ role: "admin" as Role, label: "Admin", icon: ShieldCheck }, { role: "teacher" as Role, label: "Teacher", icon: UsersRound }, { role: "student" as Role, label: "Student", icon: GraduationCap }]).map((item) => <button key={item.role} onClick={() => quickLogin(item.role)} className={cn("group flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-border bg-card px-2 py-4 text-xs font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:bg-secondary", email === demoAccounts[item.role].email && "border-primary/50 bg-secondary/50")}><item.icon className="size-5 text-primary" />{item.label}<span className="flex items-center gap-1 text-[10px] font-medium text-muted-foreground opacity-0 transition group-hover:opacity-100"><Check className="size-3" />Open demo</span></button>)}</div>
        <p className="mt-6 text-center text-xs leading-5 text-muted-foreground">Demo password for all roles: <code className="rounded bg-muted px-1.5 py-0.5 font-semibold text-foreground">demo123</code></p>
      </div>
    </section>
  </main>;
}
