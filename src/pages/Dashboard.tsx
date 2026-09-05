import { api } from "@/convex/_generated/api";
import type { Doc, Id } from "@/convex/_generated/dataModel";
import { GlassBackdrop } from "@/components/GlassBackdrop";
import { CoveLogo } from "@/components/CoveLogo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/use-auth";
import { format } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Inbox,
  ListTodo,
  Loader2,
  LogOut,
  Plus,
  Sparkles,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { useMutation, useQuery } from "convex/react";
import { toast } from "sonner";

type UserDoc = Doc<"users">;

const AVATAR_COLORS = [
  "bg-sky-100 text-sky-700",
  "bg-indigo-100 text-indigo-700",
  "bg-teal-100 text-teal-700",
  "bg-violet-100 text-violet-700",
  "bg-cyan-100 text-cyan-700",
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-fuchsia-100 text-fuchsia-700",
];

function displayName(u: UserDoc | null | undefined): string {
  if (!u) return "Unknown";
  if (u.name) return u.name;
  if (u.email) return u.email.split("@")[0];
  return u.isAnonymous ? "Guest" : "Team member";
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function colorFor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

function MemberAvatar({
  user,
  className,
}: {
  user: UserDoc | null | undefined;
  className?: string;
}) {
  const name = displayName(user);
  return (
    <Avatar
      className={`size-7 text-[10px] font-semibold ring-2 ring-white ${className ?? ""}`}
    >
      <AvatarFallback className={`bg-slate-100 text-slate-600 ${user ? colorFor(user._id) : ""}`}>
        {initialsOf(name)}
      </AvatarFallback>
    </Avatar>
  );
}

type Filter = "all" | "open" | "done" | "mine";

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const todos = useQuery(api.todos.list);
  const members = useQuery(api.members.listMembers);
  const addTodo = useMutation(api.todos.add);
  const toggleTodo = useMutation(api.todos.toggle);
  const assignTodo = useMutation(api.todos.assign);
  const removeTodo = useMutation(api.todos.remove);

  const [filter, setFilter] = useState<Filter>("all");
  const [text, setText] = useState("");
  const [assignee, setAssignee] = useState<string>("none");
  const [isAdding, setIsAdding] = useState(false);

  const loading = todos === undefined || members === undefined;

  const stats = useMemo(() => {
    const list = todos ?? [];
    const open = list.filter((t) => !t.completed).length;
    const done = list.filter((t) => t.completed).length;
    const mine = list.filter((t) => t.assigneeId === user?._id).length;
    return {
      total: list.length,
      open,
      done,
      mine,
      percent: list.length > 0 ? Math.round((done / list.length) * 100) : 0,
    };
  }, [todos, user]);

  const { visibleOpen, visibleDone } = useMemo(() => {
    const list = todos ?? [];
    const mineOnly = (t: (typeof list)[number]) =>
      filter !== "mine" || t.assigneeId === user?._id;
    const open = list.filter((t) => !t.completed && mineOnly(t));
    const done = list.filter((t) => t.completed && mineOnly(t));
    return {
      visibleOpen: filter === "done" ? [] : open,
      visibleDone: filter === "open" ? [] : done,
    };
  }, [todos, filter, user]);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || isAdding) return;
    setIsAdding(true);
    try {
      await addTodo({
        text: trimmed,
        assigneeId: assignee === "none" ? undefined : (assignee as Id<"users">),
      });
      setText("");
      setAssignee("none");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not add to-do. Try again.",
      );
    } finally {
      setIsAdding(false);
    }
  };

  const handleToggle = async (id: Id<"todos">, completed: boolean) => {
    try {
      await toggleTodo({ id });
      if (!completed) {
        toast.success("Nice — checked off!", { duration: 2000 });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update to-do.");
    }
  };

  const handleAssign = async (
    id: Id<"todos">,
    next: string,
  ) => {
    try {
      await assignTodo({
        id,
        assigneeId: next === "none" ? undefined : (next as Id<"users">),
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not assign to-do.");
    }
  };

  const handleRemove = async (id: Id<"todos">) => {
    try {
      await removeTodo({ id });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not remove to-do.");
    }
  };

  const filterChips: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All", count: stats.total },
    { key: "open", label: "To do", count: stats.open },
    { key: "done", label: "Done", count: stats.done },
    { key: "mine", label: "Mine", count: stats.mine },
  ];

  const renderRow = (todo: NonNullable<typeof todos>[number]) => (
    <motion.div
      key={todo._id}
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.25 }}
      className="group flex items-center gap-3 rounded-2xl bg-white/60 px-4 py-3 ring-1 ring-white/60 transition-shadow hover:shadow-[0_8px_24px_-12px_rgba(56,130,246,0.35)]"
    >
      <Checkbox
        checked={todo.completed}
        onCheckedChange={() => handleToggle(todo._id, todo.completed)}
        className="size-5 rounded-lg border-slate-300 bg-white/80 data-[state=checked]:border-transparent data-[state=checked]:bg-gradient-to-br data-[state=checked]:from-sky-400 data-[state=checked]:to-indigo-500"
        aria-label={todo.completed ? "Mark as not done" : "Mark as done"}
      />
      <div className="min-w-0 flex-1">
        <p
          className={`truncate text-sm ${
            todo.completed
              ? "text-muted-foreground line-through"
              : "font-medium text-foreground"
          }`}
        >
          {todo.text}
        </p>
        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-muted-foreground">
          <span className="truncate">
            added by {displayName(todo.creator)}
          </span>
          {todo.completedAt && (
            <span className="flex shrink-0 items-center gap-1 text-emerald-600">
              · done {format(new Date(todo.completedAt), "MMM d")}
            </span>
          )}
        </p>
      </div>

      {/* Assignee control */}
      <div className="flex shrink-0 items-center gap-1.5">
        {todo.assignee ? (
          <MemberAvatar user={todo.assignee} />
        ) : (
          <span
            className="flex size-7 items-center justify-center rounded-full bg-white/80 text-slate-400 ring-2 ring-white"
            title="Unassigned"
          >
            <Circle className="size-3.5" />
          </span>
        )}
        <Select
          value={todo.assigneeId ?? "none"}
          onValueChange={(v) => handleAssign(todo._id, v)}
        >
          <SelectTrigger
            size="sm"
            className="glass-chip h-8 w-fit max-w-[9.5rem] rounded-full border-white/70 px-2.5 text-xs shadow-none"
            aria-label={`Assignee for ${todo.text}`}
          >
            <SelectValue>
              {todo.assigneeId ? (
                <span className="flex items-center gap-1.5">
                  <span className="truncate">
                    {displayName(todo.assignee)}
                  </span>
                </span>
              ) : (
                <span className="text-muted-foreground">Assign…</span>
              )}
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="glass-strong border-white/70">
            <SelectItem value="none">
              <span className="flex items-center gap-2 text-slate-500">
                <Circle className="size-3.5" /> Unassigned
              </span>
            </SelectItem>
            {members?.map((m) => (
              <SelectItem key={m._id} value={m._id}>
                <span className="flex items-center gap-2">
                  <UserCheck className="size-3.5 text-muted-foreground" />
                  {displayName(m)}
                  {m._id === user?._id && (
                    <span className="text-[10px] font-semibold text-sky-600">
                      (you)
                    </span>
                  )}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-8 shrink-0 text-muted-foreground opacity-0 transition-opacity hover:bg-rose-50 hover:text-rose-500 group-hover:opacity-100 focus-visible:opacity-100"
        onClick={() => handleRemove(todo._id)}
        aria-label={`Delete ${todo.text}`}
      >
        <Trash2 className="size-4" />
      </Button>
    </motion.div>
  );

  return (
    <main className="min-h-screen text-foreground">
      <GlassBackdrop />

      {/* Top bar */}
      <header className="sticky top-4 z-40 mx-auto mt-4 w-[calc(100%-2rem)] max-w-5xl">
        <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              className="flex cursor-pointer items-center gap-2.5"
              onClick={() => navigate("/")}
              aria-label="Back to home"
            >
              <CoveLogo />
              <span className="text-lg font-extrabold tracking-tight">
                Cove
              </span>
            </button>
            <Badge variant="outline" className="glass-chip gap-1 rounded-full border-white/70 px-2.5 py-1 text-[11px] font-semibold text-sky-700 shadow-none">
              <Users className="size-3" />
              Team board
            </Badge>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Member stack */}
            {members && members.length > 0 && (
              <div className="hidden -space-x-2 sm:flex">
                {members.slice(0, 5).map((m) => (
                  <MemberAvatar key={m._id} user={m} />
                ))}
                {members.length > 5 && (
                  <span className="flex size-7 items-center justify-center rounded-full bg-white/80 text-[10px] font-bold text-slate-500 ring-2 ring-white">
                    +{members.length - 5}
                  </span>
                )}
              </div>
            )}

            {/* Current user menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-2 rounded-full p-0.5 transition-opacity hover:opacity-80"
                  aria-label="Account menu"
                >
                  <Avatar className="size-8 text-xs font-bold ring-2 ring-white">
                    <AvatarFallback
                      className={`${user ? colorFor(user._id) : "bg-slate-100 text-slate-600"}`}
                    >
                      {initialsOf(displayName(user))}
                    </AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="glass-strong w-60 border-white/70"
              >
                <DropdownMenuLabel className="font-normal">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {displayName(user)}
                  </p>
                  <p className="truncate text-xs font-normal text-muted-foreground">
                    {user?.email ?? "Guest session"}
                  </p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={handleSignOut}
                  className="cursor-pointer"
                >
                  <LogOut />
                  Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:pt-14">
        {loading ? (
          <div className="glass-panel flex h-72 items-center justify-center rounded-3xl">
            <Loader2 className="size-6 animate-spin text-sky-500" />
          </div>
        ) : (
          <>
            {/* Greeting + stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-col gap-1.5">
                <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <CalendarDays className="size-4 text-sky-500" />
                  {format(new Date(), "EEEE, MMMM d")}
                </p>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  {greeting}, {displayName(user).split(" ")[0]}.
                </h1>
                <p className="text-sm text-muted-foreground">
                  Here&apos;s what your team is moving today.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="glass-chip rounded-2xl p-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    To do
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-foreground">
                    {stats.open}
                  </p>
                </div>
                <div className="glass-chip rounded-2xl p-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    Done
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-2xl font-extrabold text-emerald-600">
                    {stats.done}
                    <CheckCircle2 className="size-4" />
                  </p>
                </div>
                <div className="glass-chip rounded-2xl p-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    Assigned to me
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-foreground">
                    {stats.mine}
                  </p>
                </div>
                <div className="glass-chip rounded-2xl p-4">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                    Progress
                  </p>
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/80">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-500"
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-foreground">
                      {stats.percent}%
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Composer */}
            <motion.form
              onSubmit={handleAdd}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-panel mt-7 flex flex-col gap-2.5 rounded-3xl p-3 sm:flex-row sm:items-center sm:p-3.5"
            >
              <div className="relative flex-1">
                <ListTodo className="absolute left-3.5 top-1/2 size-4.5 -translate-y-1/2 text-sky-500" />
                <Input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Add a to-do for the team…"
                  className="glass-strong h-11 rounded-xl border-transparent pl-10 shadow-none"
                  maxLength={500}
                  disabled={isAdding}
                />
              </div>
              <div className="flex items-center gap-2.5">
                <Select value={assignee} onValueChange={setAssignee}>
                  <SelectTrigger className="glass-chip h-11 w-full rounded-xl border-white/70 px-3 text-sm shadow-none sm:w-auto">
                    <SelectValue placeholder="Assign to…" />
                  </SelectTrigger>
                  <SelectContent className="glass-strong border-white/70">
                    <SelectItem value="none">
                      <span className="flex items-center gap-2 text-slate-500">
                        <Circle className="size-3.5" /> Unassigned
                      </span>
                    </SelectItem>
                    {members?.map((m) => (
                      <SelectItem key={m._id} value={m._id}>
                        <span className="flex items-center gap-2">
                          {displayName(m)}
                          {m._id === user?._id && (
                            <span className="text-[10px] font-semibold text-sky-600">
                              (you)
                            </span>
                          )}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  type="submit"
                  className="h-11 shrink-0 gap-1.5 rounded-xl px-5 shadow-[0_12px_24px_-10px_rgba(56,130,246,0.55)]"
                  disabled={isAdding || !text.trim()}
                >
                  {isAdding ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Plus className="size-4" />
                  )}
                  Add
                </Button>
              </div>
            </motion.form>

            {/* Filters */}
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {filterChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => setFilter(chip.key)}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all ${
                    filter === chip.key
                      ? "bg-gradient-to-br from-sky-500 to-indigo-500 text-white shadow-[0_8px_20px_-8px_rgba(56,130,246,0.6)]"
                      : "glass-chip text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {chip.label}
                  <span
                    className={`rounded-full px-1.5 text-[11px] font-bold ${
                      filter === chip.key
                        ? "bg-white/25 text-white"
                        : "bg-white/70 text-slate-500"
                    }`}
                  >
                    {chip.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Lists */}
            <div className="mt-6 space-y-7">
              {visibleOpen.length > 0 && (
                <section>
                  <h2 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-sky-500" />
                    To do · {visibleOpen.length}
                  </h2>
                  <div className="space-y-2">
                    <AnimatePresence initial={false}>
                      {visibleOpen.map(renderRow)}
                    </AnimatePresence>
                  </div>
                </section>
              )}

              {visibleDone.length > 0 && (
                <section>
                  <h2 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    <span className="size-1.5 rounded-full bg-emerald-400" />
                    Completed · {visibleDone.length}
                  </h2>
                  <div className="space-y-2">
                    <AnimatePresence initial={false}>
                      {visibleDone.map(renderRow)}
                    </AnimatePresence>
                  </div>
                </section>
              )}

              {visibleOpen.length === 0 && visibleDone.length === 0 && (
                <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-16 text-center">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 text-sky-600 ring-1 ring-white/70">
                    {stats.total === 0 ? (
                      <Sparkles className="size-7" />
                    ) : (
                      <Inbox className="size-7" />
                    )}
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-tight">
                    {stats.total === 0 ? "The board is clear" : "Nothing here"}
                  </h3>
                  <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
                    {stats.total === 0
                      ? "Add your team’s first to-do above — it’ll appear here for everyone instantly."
                      : "No to-dos match this filter. Try another view."}
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </main>
  );
}