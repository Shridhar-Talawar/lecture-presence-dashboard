import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, Mail, ScanFace } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: pageMeta("Reset your password", "Request a secure password reset link for your AttendWise college account.") }),
  component: ForgotPassword,
});

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError("Enter a valid college email address."); return; }
    setError(""); setSent(true);
  };
  return <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background p-5"><div className="absolute top-0 right-0 left-0 h-1 bg-primary" /><div className="w-full max-w-md"><Link to="/" className="mb-8 flex items-center justify-center gap-2"><span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground"><ScanFace className="size-6" /></span><span className="font-display text-2xl font-extrabold">AttendWise</span></Link><div className="surface-card p-7 sm:p-8">{sent ? <div className="text-center"><div className="mx-auto flex size-14 items-center justify-center rounded-full bg-success-soft text-success-foreground"><CheckCircle2 className="size-7" /></div><h1 className="mt-5 text-2xl font-bold">Check your inbox</h1><p className="mt-3 text-sm leading-6 text-muted-foreground">If an account exists for <strong className="text-foreground">{email}</strong>, a password reset link is on its way. The link expires in 30 minutes.</p><Button asChild className="mt-6 w-full"><Link to="/">Return to sign in</Link></Button><button onClick={() => setSent(false)} className="mt-4 cursor-pointer text-xs font-semibold text-primary hover:underline">Use a different email</button></div> : <><div className="mb-6"><div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-secondary text-primary"><Mail className="size-5" /></div><h1 className="text-2xl font-bold">Reset your password</h1><p className="mt-2 text-sm leading-6 text-muted-foreground">Enter your college email and we’ll send you a secure reset link.</p></div><form onSubmit={submit} noValidate><div className="space-y-2"><Label htmlFor="reset-email">College email</Label><Input id="reset-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@college.edu" className="h-11" autoFocus /></div>{error && <p role="alert" className="mt-2 text-sm font-medium text-destructive">{error}</p>}<Button type="submit" size="lg" className="mt-5 w-full">Send reset link</Button></form><Button variant="ghost" asChild className="mt-4 w-full"><Link to="/"><ArrowLeft />Back to sign in</Link></Button></>}</div><p className="mt-6 text-center text-xs text-muted-foreground">Demo mode: no email is actually sent.</p></div></main>;
}
