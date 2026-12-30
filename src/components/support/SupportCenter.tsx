import { useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Inbox, BookOpen, BarChart3, Settings, Sparkles, RefreshCw } from "lucide-react";
import { canSendSupportReply } from "@/lib/support.logic";
import type { Database } from "@/integrations/supabase/types";
import { supportListConversations, supportGetConversation, supportUpdateConversation, supportAddNote, supportDraftReply, supportSendReply, supportListKb, supportSaveKb, supportDeleteKb, supportGetSettings, supportSaveSettings, supportStats } from "@/lib/support.functions";

const field = "min-h-11 w-full rounded-md border border-border bg-background px-3 py-2 text-sm";
const secondary = "btn-outline-gold min-h-11 px-4 py-2 text-xs disabled:opacity-40";
const primary = "btn-gold min-h-11 px-4 py-2 text-xs disabled:opacity-40";
const date = (v: string) => new Date(v).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" });
const human = (v: string) => v.replace(/_/g, " ");
function Field({ name, children }: { name: string; children: ReactNode }) { return <label className="block space-y-2 text-sm"><span className="text-muted-foreground">{name}</span>{children}</label>; }
function Notice({ error }: { error: unknown }) { return error ? <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm">{error instanceof Error ? error.message : "Something went wrong. Please try again."}</p> : null; }
function Badge({ children }: { children: ReactNode }) { return <span className="inline-block rounded-md border border-gold/30 bg-gold/10 px-2 py-1 text-[11px] capitalize text-gold">{children}</span>; }

export function SupportCenter() {
  const [tab, setTab] = useState("inbox");
  const tabs = [{ key: "inbox", label: "Inbox", icon: Inbox }, { key: "kb", label: "Knowledge Base", icon: BookOpen }, { key: "analytics", label: "Support analytics", icon: BarChart3 }, { key: "settings", label: "Support settings", icon: Settings }];
  return <section aria-label="Support Center" className="min-w-0 space-y-6">
    <div className="panel-luxe p-5"><p className="text-eyebrow text-gold">Customer care · EMMY & ABBY</p><h2 className="mt-2 text-3xl">A personal touch. A clearer answer.</h2><p className="mt-2 max-w-2xl text-sm text-muted-foreground">Manage on-site conversations and review AI-assisted replies. Sending posts to the customer's website chat only — no email or WhatsApp is sent.</p></div>
    <nav aria-label="Support sections" className="flex flex-wrap gap-2">{tabs.map(({ key, label, icon: Icon }) => <button key={key} onClick={() => setTab(key)} aria-pressed={tab === key} className={`${tab === key ? primary : secondary} flex items-center gap-2`}><Icon size={16} aria-hidden="true" />{label}</button>)}</nav>
    {tab === "inbox" && <SupportInbox />}{tab === "kb" && <KnowledgeBase />}{tab === "analytics" && <SupportAnalytics />}{tab === "settings" && <SupportSettings />}
  </section>;
}

function SupportInbox() {
  const list = useServerFn(supportListConversations);
  const [id, setId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | "open" | "pending" | "escalated" | "resolved">("all");
  const [page, setPage] = useState(0);
  const inbox = useQuery({ queryKey: ["support", "inbox", query, status, page], queryFn: () => list({ data: { query, status, page } }), refetchInterval: 30000 });
  return <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(250px,0.8fr)_minmax(0,2fr)]">
    <section className="panel-luxe min-w-0 p-4" aria-label="Conversations">
      <div className="flex items-center justify-between gap-2"><h3 className="text-2xl">Conversations</h3><button className={secondary} aria-label="Refresh inbox" onClick={() => inbox.refetch()}><RefreshCw size={16} /></button></div>
      <div className="mt-4 space-y-3"><Field name="Search subjects"><input className={field} value={query} maxLength={80} onChange={(e) => { setQuery(e.target.value); setPage(0); }} placeholder="Search conversations…" /></Field><Field name="Filter status"><select className={field} value={status} onChange={(e) => { setStatus(e.target.value as typeof status); setPage(0); }}>{["all", "open", "pending", "escalated", "resolved"].map((s) => <option key={s} value={s}>{human(s)}</option>)}</select></Field></div>
      <Notice error={inbox.error} />{inbox.isPending && <p className="mt-5 text-sm" role="status">Loading conversations…</p>}
      <div className="mt-5 space-y-2">{inbox.data?.rows.map((c) => <button key={c.id} onClick={() => setId(c.id)} aria-pressed={id === c.id} className={`w-full rounded-md border p-4 text-left ${id === c.id ? "border-gold bg-gold/10" : "border-border hover:border-gold/50"}`}><span className="block truncate text-sm font-semibold">{c.customer_name || "Guest customer"}</span><span className="mt-1 block truncate text-xs text-muted-foreground">{c.subject}</span><span className="mt-3 flex flex-wrap gap-2"><Badge>{c.status}</Badge><Badge>{c.priority}</Badge>{c.is_demo && <Badge>Demo</Badge>}</span><span className="mt-2 block text-[11px] text-muted-foreground">{date(c.last_message_at)}</span></button>)}</div>
      {inbox.data?.total === 0 && <p className="py-8 text-sm text-muted-foreground">No conversations match this filter.</p>}
      <div className="mt-4 flex items-center justify-between gap-2 text-xs"><button className={secondary} disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Previous</button><span>{page + 1} / {Math.max(1, Math.ceil((inbox.data?.total ?? 0) / 25))}</span><button className={secondary} disabled={(page + 1) * 25 >= (inbox.data?.total ?? 0)} onClick={() => setPage((p) => p + 1)}>Next</button></div>
    </section>
    {id ? <Conversation key={id} id={id} /> : <div className="panel-luxe flex min-h-80 flex-col items-center justify-center p-8 text-center"><Inbox className="text-gold" size={32} /><h3 className="mt-4 text-2xl">Every conversation starts here</h3><p className="mt-2 text-sm text-muted-foreground">Select a conversation to view its history and reply.</p></div>}
  </div>;
}

function Conversation({ id }: { id: string }) {
  const get = useServerFn(supportGetConversation);
  const update = useServerFn(supportUpdateConversation);
  const addNote = useServerFn(supportAddNote);
  const draft = useServerFn(supportDraftReply);
  const send = useServerFn(supportSendReply);
  const qc = useQueryClient();
  const refresh = () => qc.invalidateQueries({ queryKey: ["support"] });
  const thread = useQuery({ queryKey: ["support", "thread", id], queryFn: () => get({ data: { id } }), refetchInterval: 15000 });
  const [reply, setReply] = useState("");
  const [aiDrafted, setAiDrafted] = useState(false);
  const [approved, setApproved] = useState(false);
  const [note, setNote] = useState("");
  const [notice, setNotice] = useState("");
  const change = useMutation({ mutationFn: update, onSuccess: () => { refresh(); setNotice("Conversation updated."); } });
  const notes = useMutation({ mutationFn: addNote, onSuccess: () => { setNote(""); refresh(); setNotice("Internal note saved — not visible to the customer."); } });
  const drafting = useMutation({ mutationFn: draft, onSuccess: (r) => { setReply(r.draft); setAiDrafted(true); setApproved(false); setNotice("AI draft ready. Review the text and approve it before sending."); } });
  const sending = useMutation({ mutationFn: send, onSuccess: () => { setReply(""); setAiDrafted(false); setApproved(false); refresh(); setNotice("Reply posted to the on-site chat. No email or WhatsApp was sent."); } });
  if (thread.isPending) return <div className="panel-luxe p-6" role="status">Loading conversation…</div>;
  if (!thread.data) return <div className="panel-luxe p-6"><Notice error={thread.error} /></div>;
  const { conversation: c, messages, notes: savedNotes, orders, otherConversations } = thread.data;
  return <section aria-label="Selected conversation" className="min-w-0 space-y-5">
    <header className="panel-luxe p-5"><p className="text-eyebrow text-gold">{c.is_demo ? "Demo conversation · not a real customer" : "Customer conversation"}</p><h3 className="mt-2 break-words text-2xl">{c.subject}</h3><div className="mt-3 flex flex-wrap gap-2"><Badge>{c.status}</Badge><Badge>{c.priority}</Badge>{c.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div></header>
    <div className="panel-luxe space-y-4 p-5"><h3 className="text-xl">Conversation details</h3><form onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); change.mutate({ data: { id, status: String(f.get("status")) as "open" | "pending" | "escalated" | "resolved", priority: String(f.get("priority")) as "low" | "normal" | "high" | "urgent", assignedTo: String(f.get("assigned")), tags: String(f.get("tags")).split(",").map((v) => v.trim()).filter(Boolean) } }); }} className="grid gap-4 sm:grid-cols-2" key={`${c.status}-${c.priority}-${c.assigned_to}-${c.tags.join()}`}>
      <Field name="Conversation status"><select name="status" className={field} defaultValue={c.status}>{["open", "pending", "escalated", "resolved"].map((v) => <option key={v}>{v}</option>)}</select></Field><Field name="Priority"><select name="priority" className={field} defaultValue={c.priority}>{["low", "normal", "high", "urgent"].map((v) => <option key={v}>{v}</option>)}</select></Field><Field name="Assigned to"><input name="assigned" className={field} maxLength={120} defaultValue={c.assigned_to ?? ""} placeholder="Team member email or name" /></Field><Field name="Tags (comma-separated)"><input name="tags" className={field} defaultValue={c.tags.join(", ")} placeholder="delivery, sizing" /></Field><button className={primary} disabled={change.isPending}>Save conversation details</button>
    </form><Notice error={change.error} /></div>
    <div className="panel-luxe p-5"><h3 className="text-xl">Message history</h3><div className="mt-4 max-h-[32rem] space-y-4 overflow-y-auto pr-1" role="log" aria-label="Message history">{messages.map((m) => <article key={m.id} className={`rounded-md border p-4 ${m.sender === "customer" ? "border-border bg-background" : "border-gold/25 bg-gold/5"}`}><p className="mb-2 text-[11px] text-muted-foreground">{m.sender === "customer" ? "Customer" : m.sender === "ai" ? "AI assistant · automated" : "Support team"} · {date(m.created_at)}{m.ai_drafted ? " · AI-assisted, reviewed" : ""}</p><p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{m.content}</p></article>)}</div>
      <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); if (canSendSupportReply(reply, aiDrafted, approved)) sending.mutate({ data: { id, content: reply, aiDrafted, approved } }); }}>
        <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl">Reply to customer</h3><button type="button" className={`${secondary} flex items-center gap-2`} disabled={drafting.isPending || sending.isPending} onClick={() => drafting.mutate({ data: { id } })}><Sparkles size={16} aria-hidden="true" />{drafting.isPending ? "Drafting…" : "Draft with AI"}</button></div>
        <Field name="Reply text"><textarea className={`${field} min-h-36`} required maxLength={4000} value={reply} onChange={(e) => { setReply(e.target.value); setApproved(false); }} placeholder="Write a reply, or generate an AI draft to review…" /></Field>
        {aiDrafted && <label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" checked={approved} onChange={(e) => setApproved(e.target.checked)} />I have reviewed and approve this AI draft</label>}
        <button className={primary} disabled={sending.isPending || drafting.isPending || !canSendSupportReply(reply, aiDrafted, approved)}>{sending.isPending ? "Sending…" : "Send to website chat"}</button><p className="text-xs text-muted-foreground">The customer sees this in their chat on this site. Internal notes are never sent.</p><Notice error={drafting.error || sending.error} />
      </form>
    </div>
    <div className="grid gap-5 lg:grid-cols-2"><section className="panel-luxe p-5"><h3 className="text-xl">Customer profile</h3><dl className="mt-4 space-y-2 break-words text-sm"><div><dt className="text-muted-foreground">Name</dt><dd>{c.customer_name || "Not provided"}</dd></div><div><dt className="text-muted-foreground">Email (customer-provided)</dt><dd>{c.customer_email || "Not provided"}</dd></div><div><dt className="text-muted-foreground">Phone (customer-provided)</dt><dd>{c.customer_phone || "Not provided"}</dd></div></dl><h4 className="mt-5 text-lg">Order history</h4><p className="text-xs text-muted-foreground">Latest orders matched by the provided email or phone. Verify identity before disclosing order details.</p>{orders.length ? orders.map((o) => <p key={o.id} className="mt-3 border-t border-border pt-3 text-sm">{o.order_number} · ₦{Number(o.total).toLocaleString("en-NG")}<span className="block text-xs text-muted-foreground">{human(o.status)} · {o.payment_status} · {date(o.created_at)}</span></p>) : <p className="mt-3 text-sm text-muted-foreground">No matching orders.</p>}<h4 className="mt-5 text-lg">Conversation history</h4>{otherConversations.length ? otherConversations.map((v) => <p key={v.id} className="mt-2 text-sm">{v.subject} · {v.status}</p>) : <p className="mt-2 text-sm text-muted-foreground">No other matching conversations.</p>}</section>
    <section className="panel-luxe p-5"><h3 className="text-xl">Internal notes</h3><p className="mt-1 text-xs text-muted-foreground">Private to administrators.</p><div className="mt-4 max-h-64 space-y-3 overflow-y-auto">{savedNotes.map((n) => <article key={n.id} className="rounded-md border border-border p-3"><p className="whitespace-pre-wrap break-words text-sm">{n.content}</p><p className="mt-2 break-words text-[11px] text-muted-foreground">{n.author} · {date(n.created_at)}</p></article>)}</div><form className="mt-4 space-y-3" onSubmit={(e) => { e.preventDefault(); notes.mutate({ data: { id, content: note } }); }}><Field name="New internal note"><textarea className={`${field} min-h-24`} value={note} maxLength={2000} required onChange={(e) => setNote(e.target.value)} /></Field><button className={secondary} disabled={notes.isPending || !note.trim()}>Save internal note</button><Notice error={notes.error} /></form></section></div>
    {notice && <p role="status" className="rounded-md border border-gold/30 bg-gold/10 p-4 text-sm">{notice}</p>}
  </section>;
}

type Article = Database["public"]["Tables"]["support_kb_articles"]["Row"];
function KnowledgeBase() {
  const list = useServerFn(supportListKb);
  const save = useServerFn(supportSaveKb);
  const remove = useServerFn(supportDeleteKb);
  const qc = useQueryClient();
  const articles = useQuery({ queryKey: ["support", "kb"], queryFn: () => list() });
  const [editing, setEditing] = useState<Article | null>(null);
  const [formKey, setFormKey] = useState(0);
  const [message, setMessage] = useState("");
  const saved = useMutation({ mutationFn: save, onSuccess: () => { qc.invalidateQueries({ queryKey: ["support", "kb"] }); setEditing(null); setFormKey((v) => v + 1); setMessage("Article saved."); } });
  const deleted = useMutation({ mutationFn: remove, onSuccess: () => { qc.invalidateQueries({ queryKey: ["support", "kb"] }); setMessage("Article deleted."); } });
  return <div className="grid min-w-0 gap-5 lg:grid-cols-2"><section className="panel-luxe space-y-4 p-5"><h3 className="text-2xl">Published knowledge. Reliable answers.</h3><p className="text-sm text-muted-foreground">Only published articles are supplied to the AI. Confirm prices and policies before publishing — these are not automatically verified.</p><Notice error={articles.error || deleted.error} />{articles.isPending && <p role="status">Loading articles…</p>}{articles.data?.map((a) => <article key={a.id} className="rounded-md border border-border p-4"><div className="flex flex-wrap items-center gap-2"><Badge>{a.category}</Badge><Badge>{a.is_published ? "Published" : "Draft"}</Badge></div><h4 className="mt-3 text-xl">{a.title}</h4><p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm text-muted-foreground">{a.content}</p><div className="mt-4 flex gap-2"><button className={secondary} aria-label={`Edit ${a.title}`} onClick={() => { setEditing(a); setFormKey((v) => v + 1); }}>Edit</button><button className={secondary} aria-label={`Delete ${a.title}`} disabled={deleted.isPending} onClick={() => { if (window.confirm(`Delete “${a.title}”?`)) deleted.mutate({ data: { id: a.id } }); }}>Delete</button></div></article>)}{articles.data?.length === 0 && <p>No articles yet. Add the first FAQ.</p>}</section>
    <section className="panel-luxe p-5"><h3 className="text-2xl">{editing ? "Edit article" : "New article"}</h3><form key={formKey} className="mt-5 space-y-4" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); saved.mutate({ data: { ...(editing ? { id: editing.id } : {}), title: String(f.get("title")), category: String(f.get("category")), content: String(f.get("content")), isPublished: f.get("published") === "on" } }); }}><Field name="Article title"><input name="title" className={field} required minLength={3} maxLength={160} defaultValue={editing?.title ?? ""} /></Field><Field name="Article category"><input name="category" className={field} required minLength={2} maxLength={40} defaultValue={editing?.category ?? "general"} /></Field><Field name="Article content"><textarea name="content" className={`${field} min-h-64`} required minLength={10} maxLength={5000} defaultValue={editing?.content ?? ""} /></Field><label className="flex min-h-11 items-center gap-3 text-sm"><input type="checkbox" name="published" defaultChecked={editing?.is_published ?? false} />Publish for AI use (business facts confirmed)</label><div className="flex flex-wrap gap-3"><button className={primary} disabled={saved.isPending}>Save article</button>{editing && <button type="button" className={secondary} onClick={() => { setEditing(null); setFormKey((v) => v + 1); }}>Cancel editing</button>}</div><Notice error={saved.error} />{message && <p role="status" className="text-sm text-gold">{message}</p>}</form></section></div>;
}

function SupportAnalytics() {
  const stats = useServerFn(supportStats);
  const result = useQuery({ queryKey: ["support", "analytics"], queryFn: () => stats() });
  const s = result.data;
  const metrics = s ? [["All conversations", s.total], ["Open / unresolved", s.open], ["Resolved", s.resolved], ["Escalated", s.escalated], ["Resolution rate", `${s.resolutionRate}%`], ["Average first response", `${s.avgFirstResponseMin} min`], ["AI-assisted resolutions", s.aiAssistedResolutions]] : [];
  return <section className="space-y-5"><div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-2xl">Support at a glance</h3><button className={secondary} onClick={() => result.refetch()}>Refresh analytics</button></div><p className="text-sm text-muted-foreground">All persisted conversations, including clearly labelled demo conversations. First response includes automated and team replies. AI-assisted resolutions are resolved conversations that used a successful AI reply or reviewed draft.</p><Notice error={result.error} />{result.isPending && <p role="status">Loading support analytics…</p>}<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{metrics.map(([label, value]) => <div className="panel-luxe p-5" key={label}><p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p><p className="mt-3 font-display text-4xl text-gold">{value}</p></div>)}</div></section>;
}

function SupportSettings() {
  const get = useServerFn(supportGetSettings);
  const save = useServerFn(supportSaveSettings);
  const qc = useQueryClient();
  const settings = useQuery({ queryKey: ["support", "settings"], queryFn: () => get() });
  const mutation = useMutation({ mutationFn: save, onSuccess: () => qc.invalidateQueries({ queryKey: ["support", "settings"] }) });
  if (settings.isPending) return <p role="status">Loading support settings…</p>;
  if (!settings.data) return <Notice error={settings.error} />;
  return <section className="panel-luxe max-w-3xl p-5"><h3 className="text-2xl">Your voice. Your business rules.</h3><p className="mt-2 text-sm text-muted-foreground">Enter confirmed business information only. Escalated conversations are flagged for your team; this does not send an external notification.</p><form className="mt-6 space-y-5" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); mutation.mutate({ data: { support_ai_tone: String(f.get("tone")), support_business_info: String(f.get("business")), support_escalation_keywords: String(f.get("keywords")), support_hours: String(f.get("hours")) } }); }}><Field name="AI tone"><textarea className={`${field} min-h-24`} name="tone" maxLength={500} defaultValue={settings.data["support_ai_tone"] ?? ""} /></Field><Field name="Business information"><textarea className={`${field} min-h-48`} name="business" maxLength={3000} defaultValue={settings.data["support_business_info"] ?? ""} /></Field><Field name="Escalation keywords (comma-separated)"><textarea className={`${field} min-h-24`} name="keywords" maxLength={1000} defaultValue={settings.data["support_escalation_keywords"] ?? ""} /></Field><Field name="Support hours"><input className={field} name="hours" maxLength={200} defaultValue={settings.data["support_hours"] ?? ""} /></Field><button className={primary} disabled={mutation.isPending}>Save support settings</button><Notice error={mutation.error} />{mutation.isSuccess && <p role="status" className="text-sm text-gold">Support settings saved.</p>}</form></section>;
}
