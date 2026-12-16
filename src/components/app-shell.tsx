import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link, Navigate, useNavigate, useRouterState } from "@tanstack/react-router";
import { Bell, BookOpen, CalendarDays, ChartNoAxesCombined, CheckCheck, ChevronDown, ClipboardCheck, Cctv, GraduationCap, History, LayoutDashboard, LogOut, Menu, PanelLeftClose, PanelLeftOpen, ScanFace, Search, Settings, UsersRound, X, type LucideIcon } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/store";
import type { Role } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type AppRoutePath = "/admin" | "/admin/students" | "/admin/teachers" | "/admin/academics" | "/admin/timetable" | "/admin/enrollment" | "/admin/classrooms" | "/admin/reports" | "/teacher" | "/teacher/timetable" | "/teacher/live" | "/teacher/review" | "/teacher/history" | "/student" | "/student/history" | "/student/subjects";
interface NavItem { label: string; path: AppRoutePath; icon: LucideIcon }
interface SearchResult { label: string; detail: string; path: AppRoutePath }
const navigation: Record<Role, NavItem[]> = {
  admin: [
    { label: "Overview", path: "/admin", icon: LayoutDashboard },
    { label: "Students", path: "/admin/students", icon: GraduationCap },
    { label: "Teachers", path: "/admin/teachers", icon: UsersRound },
    { label: "Subjects & Classes", path: "/admin/academics", icon: BookOpen },
    { label: "Timetable", path: "/admin/timetable", icon: CalendarDays },
    { label: "Face Enrollment", path: "/admin/enrollment", icon: ScanFace },
    { label: "Classrooms & Cameras", path: "/admin/classrooms", icon: Cctv },
    { label: "Attendance Reports", path: "/admin/reports", icon: ChartNoAxesCombined },
  ],
  teacher: [
    { label: "Overview", path: "/teacher", icon: LayoutDashboard },
    { label: "My Timetable", path: "/teacher/timetable", icon: CalendarDays },
    { label: "Live Attendance", path: "/teacher/live", icon: ScanFace },
    { label: "Review & Finalize", path: "/teacher/review", icon: ClipboardCheck },
    { label: "Attendance History", path: "/teacher/history", icon: History },
  ],
  student: [
    { label: "Overview", path: "/student", icon: LayoutDashboard },
    { label: "My Attendance History", path: "/student/history", icon: History },
    { label: "Subject-wise Details", path: "/student/subjects", icon: BookOpen },
  ],
};

const roleLabels: Record<Role, string> = { admin: "Administrator", teacher: "Teacher", student: "Student" };

function RoleRedirect({ role }: { role: Role }) {
  if (role === "admin") return <Navigate to="/admin" replace />;
  if (role === "teacher") return <Navigate to="/teacher" replace />;
  return <Navigate to="/student" replace />;
}

export function AppShell({ role, children }: { role: Role; children: ReactNode }) {
  const { session, hydrated, logout, loginAs, students } = useApp();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [unread, setUnread] = useState(3);

  useEffect(() => { setMobileOpen(false); setSearchOpen(false); }, [pathname]);

  const searchResults = useMemo<SearchResult[]>(() => {
    const query = search.trim().toLowerCase();
    if (!query) return [];
    const pages = navigation[role].filter((item) => item.label.toLowerCase().includes(query)).map((item) => ({ label: item.label, detail: "Page", path: item.path }));
    const people: SearchResult[] = role === "student" ? [] : students.filter((student) => student.name.toLowerCase().includes(query) || student.rollNo.toLowerCase().includes(query)).slice(0, 4).map((student): SearchResult => ({ label: student.name, detail: student.rollNo, path: role === "admin" ? "/admin/students" : "/teacher/review" }));
    return [...pages, ...people].slice(0, 6);
  }, [search, role, students]);

  if (!hydrated) return <div className="flex min-h-screen items-center justify-center bg-background"><div className="flex items-center gap-3 text-sm font-medium text-muted-foreground"><span className="size-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />Loading AttendWise…</div></div>;
  if (!session) return <Navigate to="/" replace />;
  if (session.role !== role) return <RoleRedirect role={session.role} />;

  const currentNav = navigation[role];
  const currentPage = currentNav.find((item) => item.path === pathname)?.label ?? "Dashboard";
  const switchRole = (nextRole: Role) => {
    loginAs(nextRole);
    if (nextRole === "admin") navigate({ to: "/admin" });
    else if (nextRole === "teacher") navigate({ to: "/teacher" });
    else navigate({ to: "/student" });
    toast.success(`Switched to the ${nextRole} demo`);
  };

  const sidebar = <aside className={cn("fixed inset-y-0 left-0 z-50 flex flex-col bg-sidebar text-sidebar-foreground transition-[width,transform] duration-300", collapsed ? "w-[76px]" : "w-[260px]", mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0")}>
    <div className={cn("flex h-[72px] shrink-0 items-center border-b border-sidebar-border", collapsed ? "justify-center px-3" : "px-5")}>
      <Link to={role === "admin" ? "/admin" : role === "teacher" ? "/teacher" : "/student"} className="flex items-center gap-3">
        <div className="relative flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-sidebar-primary text-sidebar-primary-foreground"><ScanFace className="size-5" /><span className="absolute -top-0.5 -right-0.5 size-2 rounded-full border-2 border-sidebar bg-success" /></div>
        {!collapsed && <div><span className="font-display text-lg font-extrabold tracking-tight">AttendWise</span><p className="text-[10px] font-medium tracking-wider text-sidebar-muted uppercase">Smart campus attendance</p></div>}
      </Link>
      <Button variant="ghost" size="icon-sm" onClick={() => setMobileOpen(false)} className="ml-auto text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground lg:hidden"><X /></Button>
    </div>
    <div className="flex-1 overflow-y-auto px-3 py-5 scrollbar-subtle">
      {!collapsed && <p className="mb-2 px-3 text-[10px] font-bold tracking-[0.15em] text-sidebar-muted uppercase">{roleLabels[role]} workspace</p>}
      <nav className="space-y-1" aria-label={`${roleLabels[role]} navigation`}>
        {currentNav.map((item) => {
          const active = pathname === item.path;
          return <Link key={item.path} to={item.path} title={collapsed ? item.label : undefined} className={cn("group flex h-11 items-center rounded-lg text-sm font-medium transition-colors", collapsed ? "justify-center px-0" : "gap-3 px-3", active ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm" : "text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground")}><item.icon className={cn("size-[18px] shrink-0", active && "text-sidebar-primary-foreground")} />{!collapsed && <span className="truncate">{item.label}</span>}{!collapsed && item.label === "Review & Finalize" && <span className="ml-auto rounded-full bg-warning px-1.5 py-0.5 text-[10px] font-bold text-sidebar">3</span>}</Link>;
        })}
      </nav>
    </div>
    <div className="shrink-0 border-t border-sidebar-border p-3">
      {!collapsed ? <div className="mb-3 rounded-lg bg-sidebar-accent p-3"><div className="flex items-center gap-2 text-xs font-semibold"><span className="size-2 rounded-full bg-success" />Recognition service online</div><p className="mt-1.5 text-[11px] leading-relaxed text-sidebar-muted">4 of 5 classroom cameras connected</p></div> : <div className="mb-3 flex justify-center" title="Recognition service online"><span className="size-2.5 rounded-full bg-success" /></div>}
      <button onClick={() => setCollapsed((value) => !value)} className="hidden h-9 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-xs font-medium text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground lg:flex"><span className={cn(collapsed && "mx-auto")}>{collapsed ? <PanelLeftOpen className="size-4" /> : <PanelLeftClose className="size-4" />}</span>{!collapsed && "Collapse sidebar"}</button>
    </div>
  </aside>;

  return <div className="min-h-screen bg-background">
    {sidebar}
    {mobileOpen && <button aria-label="Close navigation" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 cursor-pointer bg-sidebar/40 backdrop-blur-sm lg:hidden" />}
    <div className={cn("min-h-screen transition-[padding] duration-300", collapsed ? "lg:pl-[76px]" : "lg:pl-[260px]")}>
      <header className="sticky top-0 z-30 flex h-[72px] items-center border-b border-border bg-card/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
        <Button variant="ghost" size="icon" className="mr-2 lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu /></Button>
        <div className="hidden min-w-0 sm:block"><div className="flex items-center gap-2 text-xs text-muted-foreground"><span>AttendWise</span><span>/</span><span className="font-medium text-foreground">{currentPage}</span></div><p className="mt-0.5 truncate text-sm font-semibold">{roleLabels[role]} Portal</p></div>
        <div className="relative ml-auto hidden w-full max-w-[320px] md:block">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onFocus={() => setSearchOpen(true)} onChange={(event) => { setSearch(event.target.value); setSearchOpen(true); }} placeholder="Search pages or students…" className="h-10 w-full rounded-lg border border-transparent bg-muted pl-9 pr-12 text-sm outline-none transition focus:border-input focus:bg-card focus:ring-2 focus:ring-primary/10" aria-label="Global search" />
          <kbd className="absolute top-1/2 right-3 -translate-y-1/2 rounded border border-border bg-card px-1.5 py-0.5 text-[10px] text-muted-foreground">⌘ K</kbd>
          {searchOpen && search && <><button className="fixed inset-0 z-10 cursor-default" aria-label="Close search" onClick={() => setSearchOpen(false)} /><div className="absolute top-12 right-0 left-0 z-20 overflow-hidden rounded-xl border border-border bg-popover p-2 shadow-float">{searchResults.length ? searchResults.map((result, index) => <Link key={`${result.label}-${index}`} to={result.path} onClick={() => { setSearch(""); setSearchOpen(false); }} className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm hover:bg-muted"><span className="font-medium">{result.label}</span><span className="text-xs text-muted-foreground">{result.detail}</span></Link>) : <p className="px-3 py-5 text-center text-sm text-muted-foreground">No matching pages or students</p>}</div></>}
        </div>
        <div className="ml-auto flex items-center gap-1.5 md:ml-4">
          <div className="relative"><Button variant="ghost" size="icon" aria-label="Notifications" onClick={() => { setNotificationsOpen((value) => !value); setProfileOpen(false); }}><Bell className="size-[18px]" />{unread > 0 && <span className="absolute top-2 right-2 flex size-4 items-center justify-center rounded-full border-2 border-card bg-destructive text-[8px] font-bold text-destructive-foreground">{unread}</span>}</Button>
            {notificationsOpen && <div className="absolute top-12 right-0 w-[min(360px,calc(100vw-2rem))] rounded-xl border border-border bg-popover p-2 shadow-float"><div className="flex items-center justify-between px-2 py-2"><h2 className="text-sm font-bold">Notifications</h2><Button variant="ghost" size="sm" onClick={() => setUnread(0)}><CheckCheck />Mark all read</Button></div>{[{ title: "3 records need review", text: "CS501 · CSE 5A · Today", color: "bg-warning" }, { title: "Camera B-102 is offline", text: "Last seen 18 minutes ago", color: "bg-destructive" }, { title: "Face enrollment completed", text: "Myra Kapoor · CS23B108", color: "bg-success" }].map((item) => <div key={item.title} className="flex gap-3 rounded-lg px-2 py-3 hover:bg-muted"><span className={cn("mt-1.5 size-2 shrink-0 rounded-full", item.color)} /><div><p className="text-sm font-semibold">{item.title}</p><p className="mt-0.5 text-xs text-muted-foreground">{item.text}</p></div></div>)}</div>}
          </div>
          <div className="mx-1 hidden h-7 w-px bg-border sm:block" />
          <div className="relative"><button onClick={() => { setProfileOpen((value) => !value); setNotificationsOpen(false); }} className="flex cursor-pointer items-center gap-2 rounded-lg p-1.5 hover:bg-muted"><Avatar name={session.name} /><div className="hidden text-left xl:block"><p className="max-w-32 truncate text-xs font-bold">{session.name}</p><p className="text-[11px] text-muted-foreground">{roleLabels[role]}</p></div><ChevronDown className="hidden size-3.5 text-muted-foreground sm:block" /></button>
            {profileOpen && <div className="absolute top-12 right-0 w-64 rounded-xl border border-border bg-popover p-2 shadow-float"><div className="border-b border-border px-2 pt-1 pb-3"><p className="text-sm font-bold">{session.name}</p><p className="mt-0.5 truncate text-xs text-muted-foreground">{session.email}</p><Badge className="mt-2">Demo workspace</Badge></div><p className="px-2 pt-3 pb-1 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Switch demo role</p>{(["admin", "teacher", "student"] as Role[]).filter((item) => item !== role).map((item) => <button key={item} onClick={() => { setProfileOpen(false); switchRole(item); }} className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-muted"><UsersRound className="size-4 text-muted-foreground" />Open {roleLabels[item]} portal</button>)}<button onClick={() => toast.info("Profile settings are available in the full deployment.")} className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-2 py-2 text-sm hover:bg-muted"><Settings className="size-4 text-muted-foreground" />Profile settings</button><button onClick={() => { logout(); navigate({ to: "/" }); }} className="mt-1 flex w-full cursor-pointer items-center gap-2 rounded-lg border-t border-border px-2 py-2.5 text-sm font-medium text-destructive hover:bg-danger-soft"><LogOut className="size-4" />Sign out</button></div>}
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">{children}</main>
    </div>
  </div>;
}
