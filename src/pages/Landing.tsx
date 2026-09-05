import { GlassBackdrop } from "@/components/GlassBackdrop";
import { CoveLogo } from "@/components/CoveLogo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ListChecks,
  Sparkles,
  UserCheck,
  Zap,
} from "lucide-react";
import { Link } from "react-router";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const AUTH_URL = "/auth?returnTo=/dashboard";

function MemberDot({ name, className }: { name: string; className: string }) {
  return (
    <div
      className={`flex size-8 items-center justify-center rounded-full text-[11px] font-semibold ring-2 ring-white ${className}`}
    >
      {name
        .split(/\s+/)
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()}
    </div>
  );
}

/** Static, beautifully-styled preview of the team to-do board. */
function BoardPreview() {
  const rows = [
    {
      text: "Ship onboarding email",
      done: true,
      who: "Noor A.",
      color: "bg-sky-100 text-sky-700",
    },
    {
      text: "Finalize Q3 roadmap",
      done: false,
      who: "Diego R.",
      color: "bg-indigo-100 text-indigo-700",
    },
    {
      text: "Fix staging deploy",
      done: false,
      who: "You",
      color: "bg-teal-100 text-teal-700",
    },
    {
      text: "Design empty states",
      done: false,
      who: "Maya C.",
      color: "bg-violet-100 text-violet-700",
    },
  ];

  return (
    <div className="relative">
      {/* Glow behind the mock */}
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-sky-300/40 via-indigo-300/30 to-teal-200/40 blur-2xl" />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="glass-panel relative rounded-3xl p-2.5"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-2 px-3 pb-3 pt-1.5">
          <span className="size-2.5 rounded-full bg-rose-300" />
          <span className="size-2.5 rounded-full bg-amber-300" />
          <span className="size-2.5 rounded-full bg-emerald-300" />
          <div className="ml-3 flex h-6 flex-1 items-center rounded-md bg-white/60 px-2.5 text-[11px] font-medium text-muted-foreground">
            cove.app/board
          </div>
        </div>

        {/* Board header */}
        <div className="flex items-center justify-between rounded-2xl bg-white/55 px-4 py-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Team board
            </p>
            <p className="text-sm font-bold text-foreground">
              4 of 5 tasks done this week
            </p>
          </div>
          <div className="h-1.5 w-24 overflow-hidden rounded-full bg-white/80">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500" />
          </div>
        </div>

        {/* Rows */}
        <div className="mt-2 space-y-1.5">
          {rows.map((row, i) => (
            <motion.div
              key={row.text}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + i * 0.12, duration: 0.5 }}
              className="flex items-center gap-3 rounded-xl bg-white/60 px-3.5 py-2.5"
            >
              <span
                className={`flex size-5 shrink-0 items-center justify-center rounded-full ${
                  row.done
                    ? "bg-gradient-to-br from-sky-400 to-indigo-500 text-white"
                    : "border-2 border-slate-300 bg-white/70"
                }`}
              >
                {row.done && <Check className="size-3" strokeWidth={3} />}
              </span>
              <span
                className={`flex-1 truncate text-sm ${
                  row.done
                    ? "text-muted-foreground line-through"
                    : "font-medium text-foreground"
                }`}
              >
                {row.text}
              </span>
              <MemberDot name={row.who} className={row.color} />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Floating activity toasts */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="glass-strong absolute -left-8 top-16 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex"
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="size-4" />
        </span>
        <div className="text-xs">
          <p className="font-semibold text-foreground">Noor completed a task</p>
          <p className="text-muted-foreground">“Ship onboarding email”</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7, duration: 0.6 }}
        className="glass-strong absolute -right-6 bottom-20 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:flex"
      >
        <span className="flex size-6 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <UserCheck className="size-4" />
        </span>
        <div className="text-xs">
          <p className="font-semibold text-foreground">Assigned to you</p>
          <p className="text-muted-foreground">“Fix staging deploy”</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function Landing() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >
      <GlassBackdrop />

      {/* Nav */}
      <header className="sticky top-4 z-40 mx-auto mt-4 w-[calc(100%-2rem)] max-w-6xl">
        <nav className="glass-panel flex items-center justify-between rounded-2xl px-4 py-3 sm:px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <CoveLogo />
            <span className="text-lg font-extrabold tracking-tight text-foreground">
              Cove
            </span>
          </Link>
          <div className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <a href="#board" className="transition-colors hover:text-foreground">
              The board
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link to={AUTH_URL}>Sign in</Link>
            </Button>
            <Button asChild>
              <Link to={AUTH_URL}>
                Get started
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto w-full max-w-6xl px-4 pt-16 pb-10 sm:pt-24">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.div variants={fadeUp}>
            <Badge variant="outline" className="glass-chip gap-1.5 rounded-full border-white/70 px-3 py-1 text-xs font-semibold text-sky-700 shadow-none">
              <Sparkles className="size-3.5 text-sky-500" />
              Shared team to-dos, in one calm place
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-6xl"
          >
            Everything your team juggles,{" "}
            <span className="text-gradient">in one calm place.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Cove is the shared home for your team&apos;s to-dos — one live board
            everyone can see, assign, and tick off together. No scattered
            chats, no forgotten threads, no “did you get my message?”
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button asChild size="lg" className="h-12 gap-2 rounded-xl px-7 text-base shadow-[0_16px_32px_-12px_rgba(56,130,246,0.5)]">
              <Link to={AUTH_URL}>
                Start organizing — it&apos;s free
                <ArrowRight className="size-4.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="glass-chip h-12 rounded-xl border-white/70 px-7 text-base shadow-none">
              <a href="#board">See it in action</a>
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center gap-3 text-sm text-muted-foreground"
          >
            <div className="flex -space-x-2">
              <MemberDot name="Noor Ahmed" className="bg-sky-100 text-sky-700" />
              <MemberDot name="Diego Ruiz" className="bg-indigo-100 text-indigo-700" />
              <MemberDot name="Maya Chen" className="bg-teal-100 text-teal-700" />
              <div className="flex size-8 items-center justify-center rounded-full bg-white/80 text-[10px] font-semibold text-slate-500 ring-2 ring-white">
                +12
              </div>
            </div>
            <span>
              Loved by small teams who&apos;d rather <b className="font-semibold text-foreground">do</b>{" "}
              than chase.
            </span>
          </motion.div>
        </motion.div>

        {/* Board preview */}
        <div id="board" className="mx-auto mt-16 max-w-3xl scroll-mt-28 sm:mt-20">
          <BoardPreview />
        </div>
      </section>

      {/* Logos */}
      <section className="border-y border-white/50 bg-white/30 py-8 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Focused teams run their day on Cove
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-sm font-bold text-slate-400">
            <span className="tracking-tight">NORTHWIND</span>
            <span className="tracking-tight">Helix Labs</span>
            <span className="tracking-tight">fern studio</span>
            <span className="tracking-tight">DAYMARK</span>
            <span className="tracking-tight">Loop &amp; Co</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-20 sm:py-28">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p variants={fadeUp} className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600">
            Why Cove
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            One board. Zero chaos.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-base leading-relaxed text-muted-foreground"
          >
            Version one does one thing deeply: a shared team to-do list that
            stays in sync for everyone, everywhere.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 grid gap-5 md:grid-cols-3"
        >
          {[
            {
              icon: ListChecks,
              tint: "bg-sky-100 text-sky-600",
              title: "A shared to-do board",
              body: "Every task lives in one live list the whole team sees the moment it changes. Add it once, and it’s on everyone’s board.",
            },
            {
              icon: UserCheck,
              tint: "bg-indigo-100 text-indigo-600",
              title: "Assign in a tap",
              body: "Point each to-do at an owner and watch the avatars line up. No ambiguity about who’s doing what.",
            },
            {
              icon: Zap,
              tint: "bg-teal-100 text-teal-600",
              title: "Real time by default",
              body: "Updates land instantly for every teammate — no refresh, no sync buttons, no “did you get that?”",
            },
          ].map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="glass-panel group rounded-3xl p-6"
            >
              <div
                className={`mb-5 flex size-12 items-center justify-center rounded-2xl ${f.tint} shadow-[inset_0_1px_0_0_rgba(255,255,255,0.8)]`}
              >
                <f.icon className="size-6" />
              </div>
              <h3 className="text-lg font-bold tracking-tight text-foreground">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 pb-20 sm:pb-28">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="glass-panel rounded-[2rem] p-8 sm:p-12"
        >
          <div className="mx-auto max-w-2xl text-center">
            <motion.p
              variants={fadeUp}
              className="text-sm font-bold uppercase tracking-[0.18em] text-sky-600"
            >
              How it works
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              From thought to done in three moves
            </motion.h2>
          </div>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-12 grid gap-8 sm:grid-cols-3"
          >
            {[
              { n: "01", title: "Create", body: "Drop a to-do onto the board in seconds. It appears for the whole team instantly." },
              { n: "02", title: "Assign", body: "Tag a teammate as the owner, or leave it open for anyone to pick up." },
              { n: "03", title: "Complete", body: "Check it off. The progress bar moves for everyone, and the win is shared." },
            ].map((step, i) => (
              <motion.div key={step.n} variants={fadeUp} className="relative">
                {i < 2 && (
                  <div className="absolute top-7 left-full hidden h-px w-8 bg-gradient-to-r from-sky-300 to-transparent sm:block" />
                )}
                <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 text-lg font-extrabold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4),0_12px_24px_-8px_rgba(56,130,246,0.5)]">
                  {step.n}
                </div>
                <h3 className="mt-4 text-lg font-bold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Testimonial */}
      <section className="mx-auto w-full max-w-4xl px-4 pb-20 sm:pb-28">
        <motion.figure
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="glass-panel rounded-[2rem] p-8 text-center sm:p-12"
        >
          <div className="flex justify-center gap-1 text-sky-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-lg">★</span>
            ))}
          </div>
          <blockquote className="mx-auto mt-6 max-w-2xl text-xl font-semibold leading-relaxed tracking-tight text-foreground sm:text-2xl">
            “We went from three chat threads to one board. Cove quietly became
            the thing our team actually opens every morning.”
          </blockquote>
          <figcaption className="mt-7 flex items-center justify-center gap-3">
            <MemberDot name="Maya Chen" className="bg-violet-100 text-violet-700" />
            <div className="text-left text-sm">
              <p className="font-bold text-foreground">Maya Chen</p>
              <p className="text-muted-foreground">Design lead, Fern Studio</p>
            </div>
          </figcaption>
        </motion.figure>
      </section>

      {/* CTA band */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:pb-28">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="relative overflow-hidden rounded-[2.5rem] p-10 text-center sm:p-16"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-sky-400 via-indigo-400 to-sky-300" />
          <div className="absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-white/30 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Give your team one less thing to juggle.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Open your team board in under a minute. No setup, no credit
              card — just a calmer way to get things done together.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 gap-2 rounded-xl bg-white px-7 text-base font-bold text-sky-700 shadow-[0_16px_32px_-12px_rgba(15,40,90,0.5)] hover:bg-sky-50"
              >
                <Link to={AUTH_URL}>
                  Open your board
                  <ArrowRight className="size-4.5" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/50 bg-white/30 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <CoveLogo />
              <span className="text-lg font-extrabold tracking-tight text-foreground">
                Cove
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The calm place for everything your team juggles. To-dos first —
              more coming.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Product
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-foreground/80">
                <li><a href="#features" className="hover:text-sky-600">Features</a></li>
                <li><a href="#board" className="hover:text-sky-600">The board</a></li>
                <li><a href="#how-it-works" className="hover:text-sky-600">How it works</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Company
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-foreground/80">
                <li><a href="#" className="hover:text-sky-600">About</a></li>
                <li><a href="#" className="hover:text-sky-600">Careers</a></li>
                <li><a href="#" className="hover:text-sky-600">Contact</a></li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Legal
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-foreground/80">
                <li><a href="#" className="hover:text-sky-600">Privacy</a></li>
                <li><a href="#" className="hover:text-sky-600">Terms</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-white/40 py-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Cove. Built for teams who’d rather do than chase.
        </div>
      </footer>
    </motion.div>
  );
}