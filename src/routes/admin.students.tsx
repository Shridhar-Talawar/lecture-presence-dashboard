import { useMemo, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Download, GraduationCap, MoreHorizontal, Pencil, Plus, SearchX, Trash2, UserCheck } from "lucide-react";
import { toast } from "sonner";
import { EmptyState, PageHeader, SearchInput } from "@/components/common";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input, Label, Select } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useApp } from "@/lib/store";
import type { Student } from "@/lib/data";
import { downloadCsv } from "@/lib/export";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/admin/students")({ head: () => ({ meta: pageMeta("Student Management", "Search, add, edit, and manage students and their face enrollment status.") }), component: StudentsPage });

const emptyForm = { name: "", rollNo: "", email: "", department: "Computer Science", semester: "5th", section: "A" };

function StudentsPage() {
  const { students, setStudents } = useApp();
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All departments");
  const [status, setStatus] = useState("All statuses");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState("");
  const filtered = useMemo(() => students.filter((student) => {
    const matchesSearch = `${student.name} ${student.rollNo} ${student.email}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (department === "All departments" || student.department === department) && (status === "All statuses" || student.status === status);
  }), [students, search, department, status]);

  const openAdd = () => { setEditing(null); setForm(emptyForm); setFormError(""); setDialogOpen(true); };
  const openEdit = (student: Student) => { setEditing(student); setForm({ name: student.name, rollNo: student.rollNo, email: student.email, department: student.department, semester: student.semester, section: student.section }); setFormError(""); setDialogOpen(true); };
  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !form.rollNo.trim() || !/^\S+@\S+\.\S+$/.test(form.email)) { setFormError("Enter a name, roll number, and valid email address."); return; }
    if (students.some((student) => student.rollNo.toLowerCase() === form.rollNo.toLowerCase() && student.id !== editing?.id)) { setFormError("That roll number is already assigned to another student."); return; }
    if (editing) setStudents((items) => items.map((student) => student.id === editing.id ? { ...student, ...form } : student));
    else setStudents((items) => [{ ...form, id: `STU-${String(items.length + 1).padStart(3, "0")}`, attendance: 0, faceEnrolled: false, status: "Active" }, ...items]);
    toast.success(editing ? "Student details updated" : `${form.name} added to the student directory`);
    setDialogOpen(false);
  };
  const remove = (student: Student) => {
    if (!window.confirm(`Remove ${student.name} from the demo directory?`)) return;
    setStudents((items) => items.filter((item) => item.id !== student.id)); toast.success("Student removed");
  };

  return <>
    <PageHeader title="Student management" description="Manage student records, class assignments, and face enrollment readiness."><Button variant="outline" onClick={() => { downloadCsv("attendwise-students.csv", ["Name", "Roll number", "Email", "Department", "Semester", "Section", "Attendance"], filtered.map((student) => [student.name, student.rollNo, student.email, student.department, student.semester, student.section, `${student.attendance}%`])); toast.success("Student list downloaded"); }}><Download />Export list</Button><Button onClick={openAdd}><Plus />Add student</Button></PageHeader>
    <div className="mb-5 grid gap-4 sm:grid-cols-3"><div className="surface-card flex items-center gap-3 p-4"><div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary"><GraduationCap className="size-5" /></div><div><p className="text-xs text-muted-foreground">Demo directory</p><p className="text-xl font-bold">{students.length} students</p></div></div><div className="surface-card flex items-center gap-3 p-4"><div className="flex size-10 items-center justify-center rounded-lg bg-success-soft text-success-foreground"><UserCheck className="size-5" /></div><div><p className="text-xs text-muted-foreground">Face enrolled</p><p className="text-xl font-bold">{students.filter((student) => student.faceEnrolled).length} students</p></div></div><div className="surface-card flex items-center gap-3 p-4"><div className="flex size-10 items-center justify-center rounded-lg bg-warning-soft text-warning-foreground"><UserCheck className="size-5" /></div><div><p className="text-xs text-muted-foreground">Below 75% attendance</p><p className="text-xl font-bold">{students.filter((student) => student.attendance < 75).length} students</p></div></div></div>
    <Card>
      <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center"><SearchInput value={search} onChange={setSearch} placeholder="Search by name, roll number, or email…" className="flex-1" /><div className="flex flex-wrap gap-2"><Select value={department} onChange={(event) => setDepartment(event.target.value)}><option>All departments</option><option>Computer Science</option><option>Electronics</option><option>Mechanical</option></Select><Select value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option>Active</option><option>Inactive</option></Select></div></div>
      {filtered.length ? <Table><TableHeader><TableRow><TableHead>Student</TableHead><TableHead>Roll number</TableHead><TableHead>Class</TableHead><TableHead>Attendance</TableHead><TableHead>Face enrollment</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader><TableBody>{filtered.map((student) => <TableRow key={student.id}><TableCell><div className="flex items-center gap-3"><Avatar name={student.name} /><div><p className="font-semibold whitespace-nowrap">{student.name}</p><p className="mt-0.5 text-xs text-muted-foreground">{student.email}</p></div></div></TableCell><TableCell className="font-mono text-xs font-semibold">{student.rollNo}</TableCell><TableCell><p className="whitespace-nowrap text-xs font-medium">{student.department}</p><p className="mt-0.5 text-xs text-muted-foreground">Sem {student.semester} · {student.section}</p></TableCell><TableCell><span className={student.attendance < 75 ? "font-bold text-destructive" : "font-bold text-success-foreground"}>{student.attendance}%</span></TableCell><TableCell><StatusBadge status={student.faceEnrolled ? "Enrolled" : "Pending"} /></TableCell><TableCell><StatusBadge status={student.status} /></TableCell><TableCell><div className="flex justify-end gap-1"><Button variant="ghost" size="icon-sm" onClick={() => openEdit(student)} aria-label={`Edit ${student.name}`}><Pencil /></Button><Button variant="ghost" size="icon-sm" onClick={() => remove(student)} aria-label={`Remove ${student.name}`} className="hover:bg-danger-soft hover:text-destructive"><Trash2 /></Button></div></TableCell></TableRow>)}</TableBody></Table> : <EmptyState icon={SearchX} title="No students found" description="Try a different search or clear one of the filters." />}
      <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground"><span>Showing {filtered.length} of {students.length} demo students</span><span className="hidden items-center gap-1 sm:flex"><MoreHorizontal className="size-3.5" />Changes are saved on this device</span></div>
    </Card>
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}><DialogContent><DialogHeader><DialogTitle>{editing ? "Edit student" : "Add a new student"}</DialogTitle><DialogDescription>{editing ? "Update this student’s directory and class details." : "Create a student record. Face enrollment can be completed next."}</DialogDescription></DialogHeader><form onSubmit={save}><div className="grid gap-4 sm:grid-cols-2"><div className="space-y-2 sm:col-span-2"><Label>Full name</Label><Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="e.g. Neha Verma" /></div><div className="space-y-2"><Label>Roll number</Label><Input value={form.rollNo} onChange={(event) => setForm({ ...form, rollNo: event.target.value })} placeholder="CS23B109" /></div><div className="space-y-2"><Label>College email</Label><Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="neha@college.edu" /></div><div className="space-y-2 sm:col-span-2"><Label>Department</Label><Select className="w-full" value={form.department} onChange={(event) => setForm({ ...form, department: event.target.value })}><option>Computer Science</option><option>Electronics</option><option>Mechanical</option></Select></div><div className="space-y-2"><Label>Semester</Label><Select className="w-full" value={form.semester} onChange={(event) => setForm({ ...form, semester: event.target.value })}><option>1st</option><option>3rd</option><option>5th</option><option>7th</option></Select></div><div className="space-y-2"><Label>Section</Label><Select className="w-full" value={form.section} onChange={(event) => setForm({ ...form, section: event.target.value })}><option>A</option><option>B</option><option>C</option></Select></div></div>{formError && <p role="alert" className="mt-4 rounded-lg bg-danger-soft p-3 text-sm text-destructive">{formError}</p>}<DialogFooter><Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button><Button type="submit">{editing ? "Save changes" : "Add student"}</Button></DialogFooter></form></DialogContent></Dialog>
  </>;
}
