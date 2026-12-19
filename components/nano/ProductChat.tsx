"use client";

import { ChevronDown, MessagesSquare, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

type Message = { id: number; room: string; staff: boolean; body: string; created_at: string };

async function request(staff: boolean, room?: string, body?: string) {
  const headers = new Headers({ "Content-Type": "application/json" });
  if (staff) {
    const { supabase } = await import("@/lib/supabase");
    const { data } = await supabase.auth.getSession();
    if (!data.session) throw new Error();
    headers.set("Authorization", "Bearer " + data.session.access_token);
  }
  const res = await fetch("/api/product-chat", {
    method: "POST", headers, body: JSON.stringify({ staff, room, body }),
  });
  if (!res.ok) throw new Error();
  return res.status === 204 ? [] : await res.json() as Message[];
}

function useMessages(staff: boolean, room?: string) {
  const [rows, setRows] = useState<Message[]>([]);
  const [offline, setOffline] = useState(false);
  const [refresh, setRefresh] = useState(0);
  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    async function load() {
      try {
        const data = await request(staff, room);
        if (!stopped) {
          setRows(data);
          setOffline(false);
        }
      } catch {
        if (!stopped) setOffline(true);
      }
      if (!stopped) timer = setTimeout(load, room ? 2500 : 4500);
    }
    load();
    return () => { stopped = true; clearTimeout(timer); };
  }, [staff, room, refresh]);
  return { rows, offline, reload: () => setRefresh(n => n + 1) };
}

function Conversation({ room, staff = false }: { room: string; staff?: boolean }) {
  const { rows, offline, reload } = useMessages(staff, room);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const last = rows[rows.length - 1]?.id;
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [last]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (sending || !draft.trim()) return;
    setSending(true);
    setFailed(false);
    try {
      await request(staff, room, draft);
      setDraft("");
      reload();
    } catch {
      setFailed(true);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-w-0 rounded-2xl border border-hairline bg-paper p-3 sm:p-5">
      <div role="log" aria-label="მიმოწერა" ref={log} className="max-h-72 space-y-3 overflow-y-auto pb-4 text-sm leading-relaxed">
        {!staff && <p className="w-fit rounded-2xl rounded-bl-sm bg-cream px-4 py-3 text-ink">გამარჯობა. ნინოს ესაუბრები თამრადან. რით შემიძლია დაგეხმარო?</p>}
        {rows.map(m => (
          <div key={m.id} className={`w-fit max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2.5 ${m.staff === staff ? "ml-auto rounded-br-sm bg-oxblood text-paper" : "rounded-bl-sm bg-cream text-ink"}`}>
            {m.body}
            <time className="mt-1 block text-right text-[11px] opacity-80" dateTime={m.created_at}>
              {new Date(m.created_at).toLocaleTimeString("ka-GE", { hour: "2-digit", minute: "2-digit" })}
            </time>
          </div>
        ))}
      </div>
      <form onSubmit={submit} className="flex items-center gap-2 border-t border-hairline pt-3">
        <input aria-label="შეტყობინება" maxLength={1000} value={draft} readOnly={sending}
          onChange={e => setDraft(e.target.value)} placeholder="დაწერე შეტყობინება…"
          className="min-w-0 flex-1 rounded-xl bg-transparent p-2 text-base text-ink focus-visible:outline-oxblood" />
        <button aria-label="გაგზავნა" disabled={offline || sending || !draft.trim()} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-oxblood text-paper disabled:opacity-40">
          <Send size={18} />
        </button>
      </form>
      {(failed || offline) && (
        <p role="alert" className="mt-2 text-sm text-oxblood">
          {failed ? "შეტყობინება ვერ გაიგზავნა." : "ჩატი დროებით მიუწვდომელია."}{" "}
          <a className="underline underline-offset-4" href="mailto:infothamra@gmail.com">მოგვწერე ელფოსტაზე</a>
        </p>
      )}
    </div>
  );
}

function visitorRoom() {
  const key = "thamra.nano.chat";
  const secret = Array.from(crypto.getRandomValues(new Uint8Array(32)), n => n.toString(16).padStart(2, "0")).join("");
  try {
    const saved = sessionStorage.getItem(key);
    const next = saved && /^[a-f0-9]{64}$/.test(saved) ? saved : secret;
    sessionStorage.setItem(key, next);
    return next;
  } catch { return secret; }
}

export function VisitorChat() {
  const [room] = useState(visitorRoom);
  return <Conversation room={room} />;
}

export default function ProductChat() {
  const [open, setOpen] = useState(false);
  function toggle() {
    setOpen(!open);
  }
  return (
    <div id="product-chat" className="mt-8 scroll-mt-24 rounded-[1.5rem] border border-oxblood/15 bg-cream p-4 sm:p-6">
      <button type="button" aria-expanded={open} aria-controls="nano-chat-panel" onClick={toggle} className="flex w-full items-center gap-3 text-left sm:gap-5">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-oxblood text-paper"><MessagesSquare size={21} strokeWidth={1.5} /></span>
        <span className="flex-1">
          <span className="block font-display text-xl text-oxblood sm:text-2xl">დამატებითი კითხვები გაქვს?</span>
          <span className="mt-1 block text-sm leading-relaxed text-read">ჩვენ აქ ვართ, რომ დაგეხმაროთ. <span className="font-medium text-oxblood underline underline-offset-4">მოგვწერე პირადად</span></span>
        </span>
        <ChevronDown className={`shrink-0 text-oxblood transition-transform ${open ? "rotate-180" : ""}`} size={19} />
      </button>
      <div id="nano-chat-panel" hidden={!open} className="mt-5">
        {open && <VisitorChat />}
      </div>
    </div>
  );
}

export function ChatInbox() {
  const { rows, offline } = useMessages(true);
  const [room, setRoom] = useState("");
  return (
    <div className="grid items-start gap-5 md:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="max-h-72 overflow-y-auto rounded-2xl bg-paper md:max-h-[32rem]">
        {offline ? <p className="p-4">ჩატი ვერ ჩაიტვირთა.</p> : !rows.length && <p className="p-4">ჯერ შეტყობინებები არ არის.</p>}
        {rows.map(m => (
          <button key={m.room} onClick={() => setRoom(m.room)} aria-pressed={room === m.room}
            className="block w-full border-b border-hairline p-4 text-left text-sm aria-pressed:bg-oxblood/10">
            <span className="block text-oxblood">სტუმარი · {m.room.slice(0, 6)} {!m.staff && "· პასუხს ელის"}</span>
            <span className="mt-1 block truncate">{m.body}</span>
          </button>
        ))}
      </div>
      {room && <Conversation key={room} room={room} staff />}
    </div>
  );
}
