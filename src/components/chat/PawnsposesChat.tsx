/**
 * Pawnsposes booking assistant: the chat bubble in the bottom-right corner.
 * A scripted bot (no AI). It books the free 30-minute demo class, opens WhatsApp with the
 * details filled in, and hands the booking to `onBooked` (see ChatAssistant.tsx).
 */
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import "./PawnsposesChat.css";

/* ------------------------------------------------------------------ types */

type Who = "child" | "me";
type Level = "new" | "moves" | "online" | "tour";
type Goal = "fun" | "rating" | "tour" | "school";
type Step =
  | "menu" | "who" | "name" | "age" | "level" | "goal"
  | "day" | "slot" | "phone" | "sum" | "edit" | "done" | "faq";
type FaqKey = "free" | "human";
type Chip = [label: string, value: string];

interface ChatState {
  step: Step;
  who: Who | null;
  name: string;
  age: string;
  level: Level | null;
  goal: Goal | null;
  day: number | null;
  slot: number | null;
  code: string;
  phone: string;
  edit: boolean;
  back: "sum" | null;
}

interface Msg {
  id: number;
  from: "bot" | "me";
  /** bot messages are trusted HTML built by this component (user input is escaped); "me" messages are plain text */
  content: string;
  typing?: boolean;
}

/** What gets handed to onBooked when the visitor confirms. */
export interface PawnsposesBooking {
  who: Who;
  name: string;
  age: string;
  level: Level;
  goal: Goal;
  code: string;
  phone: string;
  /** class start, ISO string */
  at: string;
  timeZone: string;
  /** the exact WhatsApp message text */
  message: string;
}

export interface PawnsposesChatProps {
  /** WhatsApp number, digits only with country code. */
  whatsappNumber?: string;
  /** How the number is shown in the "Talk to a coach" answer. */
  whatsappDisplay?: string;
  email?: string;
  /** Bookable hours (24h clock, visitor's local time). */
  slots?: number[];
  /** Default country code for the phone number. */
  defaultCountryCode?: string;
  /** Where "Open Pawnsposes AI" / "Try a free lesson" goes if onNavigate isn't given. */
  learnHref?: string;
  /** Called instead of a full page load for in-app links (e.g. Next.js router.push). */
  onNavigate?: (href: string) => void;
  /** Called when the visitor taps "Confirm on WhatsApp". Use it to save the lead to your backend. */
  onBooked?: (booking: PawnsposesBooking) => void;
  /** Hide the "Want a free class?" bubble (e.g. on your booking page). */
  hideHint?: boolean;
  /** Seconds before the hint bubble appears. */
  hintDelaySeconds?: number;
}

/** Imperative handle: ref.current.open(), .close(), .send("How much is it?") */
export interface PawnsposesChatHandle {
  open: () => void;
  close: () => void;
  send: (text: string) => void;
}

/* ---------------------------------------------------------------- helpers */

const LV: Record<Level, string> = {
  new: "Brand new",
  moves: "Knows the moves",
  online: "Plays online",
  tour: "Plays tournaments",
};
const GL: Record<Goal, string> = {
  fun: "Learn and have fun",
  rating: "Improve rating",
  tour: "Win tournaments",
  school: "School or club team",
};
const CODES = ["+353", "+966", "+974", "+977", "+880", "+971", "+91", "+44", "+65", "+61", "+49", "+34", "+39", "+40", "+1"];
const MENU: Chip[] = [
  ["Book a free class", "book"],
  ["Is the first class free?", "faq:free"],
  ["Talk to a coach", "faq:human"],
];

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string,
  );

const store = {
  get<T>(k: string, d: T): T {
    try {
      const v = localStorage.getItem("pp_" + k);
      return v == null ? d : (JSON.parse(v) as T);
    } catch {
      return d;
    }
  },
  set(k: string, v: unknown) {
    try {
      localStorage.setItem("pp_" + k, JSON.stringify(v));
    } catch {
      /* storage blocked */
    }
  },
};

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const timeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone";
  } catch {
    return "your time zone";
  }
};

/** Next 7 days, starting tomorrow, at midnight local time. */
const makeDays = () =>
  [...Array(7)].map((_, j) => {
    const d = new Date();
    d.setDate(d.getDate() + j + 1);
    d.setHours(0, 0, 0, 0);
    return d;
  });

const fmtT = (d: Date, h: number) => {
  const x = new Date(d);
  x.setHours(h);
  return x.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
};

function confetti() {
  if (reducedMotion()) return;
  const c = document.createElement("canvas");
  c.className = "cb-confetti";
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  document.body.appendChild(c);
  const x = c.getContext("2d");
  if (!x) return c.remove();
  const cols = ["#E7AC20", "#123826", "#1F7A4D", "#F5D78A"];
  const ps = [...Array(70)].map(() => ({
    x: window.innerWidth / 2,
    y: window.innerHeight * 0.4,
    vx: (Math.random() - 0.5) * 12,
    vy: -Math.random() * 10 - 4,
    s: Math.random() * 6 + 4,
    c: cols[(Math.random() * 4) | 0],
    r: Math.random() * 6,
  }));
  const t0 = performance.now();
  (function f(t: number) {
    const k = (t - t0) / 1200;
    x.clearRect(0, 0, c.width, c.height);
    ps.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.45;
      p.r += 0.2;
      x.save();
      x.globalAlpha = Math.max(0, 1 - k);
      x.translate(p.x, p.y);
      x.rotate(p.r);
      x.fillStyle = p.c;
      x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      x.restore();
    });
    if (k < 1) requestAnimationFrame(f);
    else c.remove();
  })(t0);
}

/* ------------------------------------------------------------------ icons */

const IconX = () => (
  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
const IconArrow = () => (
  <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);
const FabIcon = () => (
  <svg className="cb-ico" viewBox="0 0 48 48" aria-hidden="true">
    <defs>
      <linearGradient id="ppcb-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#F6CF6A" />
        <stop offset="1" stopColor="#E7AC20" />
      </linearGradient>
    </defs>
    <path
      d="M24 6C13.5 6 5 13.2 5 22.2c0 4.6 2.2 8.7 5.8 11.7L9.5 41.5l8.3-4.1c1.9.5 4 .8 6.2.8 10.5 0 19-7.2 19-16S34.5 6 24 6z"
      fill="url(#ppcb-g)"
    />
    <g fill="#123826">
      <circle cx="24" cy="14.6" r="3.6" />
      <path d="M20.6 19.4h6.8l-1.3 2.3c1.5 1.9 2.4 4.5 2.6 7.4h-9.4c.2-2.9 1.1-5.5 2.6-7.4z" />
      <rect x="17.4" y="29.6" width="13.2" height="3.4" rx="1.4" />
    </g>
  </svg>
);
/** Pawnsposes logo mark (green coin with the gold pawn). */
const LogoMark = () => (
  <svg viewBox="0 0 192 192" aria-hidden="true">
    <defs>
      <radialGradient id="ppcb-bg" cx="50%" cy="38%" r="70%">
        <stop offset="0" stopColor="#256A48" />
        <stop offset=".65" stopColor="#1A5338" />
        <stop offset="1" stopColor="#123F2A" />
      </radialGradient>
      <linearGradient id="ppcb-gs" gradientUnits="userSpaceOnUse" x1="180" y1="120" x2="470" y2="420">
        <stop offset="0" stopColor="#F7E6A6" />
        <stop offset=".45" stopColor="#E6C36A" />
        <stop offset=".7" stopColor="#C99A3C" />
        <stop offset="1" stopColor="#E9C878" />
      </linearGradient>
      <linearGradient id="ppcb-ls" gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="570" y2="0">
        <stop offset="0" stopColor="#C98F35" />
        <stop offset=".45" stopColor="#DDB35A" />
        <stop offset=".75" stopColor="#F3DB96" />
        <stop offset="1" stopColor="#F7E6AE" />
      </linearGradient>
    </defs>
    <circle cx="96" cy="96" r="96" fill="url(#ppcb-bg)" />
    <g transform="translate(35.20 38.05) scale(0.19)" strokeLinecap="round" strokeLinejoin="round">
      <g fill="url(#ppcb-gs)">
        <rect x="314" y="48" width="12" height="32" rx="3.5" />
        <rect x="305" y="57" width="30" height="10" rx="3.5" />
        <path d="M301 84h38a3 3 0 0 1 2.6 4.4L336 100H304l-5.6-11.6A3 3 0 0 1 301 84z" />
        <path d="M307 103h26c16 7 24 22 22 41-2 16-13 24-17 35-3 9-1 19 9 31l18 42H275l18-42c10-12 12-22 9-31-4-11-15-19-17-35-2-19 6-34 22-41z" />
      </g>
      <g fill="none" stroke="url(#ppcb-gs)" strokeWidth="38">
        <path d="M320 250C268 256 204 300 200 346c-4 44 36 68 76 58 30-8 40-32 36-64-3-26-8-52 8-88z" />
        <path d="M320 250C372 256 436 300 440 346c4 44-36 68-76 58-30-8-40-32-36-64 3-26 8-52-8-88z" />
      </g>
      <path d="M320 270C311 300 306 330 320 398" fill="none" stroke="#1A5338" strokeWidth="4" opacity=".5" />
      <g fill="none" stroke="url(#ppcb-ls)" strokeWidth="44">
        <path d="M262 470H130c-54 0-54 86 0 86h72l244-86h66c54 0 54 86 0 86H380z" />
      </g>
      <path d="M248 537L400 484" stroke="#1A5338" strokeWidth="58" strokeLinecap="butt" />
      <path d="M242 539L406 482" stroke="url(#ppcb-ls)" strokeWidth="44" strokeLinecap="butt" />
    </g>
  </svg>
);

/* -------------------------------------------------------------- component */

const PawnsposesChat = forwardRef<PawnsposesChatHandle, PawnsposesChatProps>(function PawnsposesChat(
  {
    whatsappNumber = "917895108392",
    whatsappDisplay = "+91 78951 08392",
    email = "contact@pawnsposes.com",
    slots = [10, 11, 12, 14, 15, 16, 17, 18, 19],
    defaultCountryCode = "+91",
    learnHref = "/learn",
    onNavigate,
    onBooked,
    hideHint = false,
    hintDelaySeconds = 1.5,
  },
  ref,
) {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(true); // true on the server; corrected after mount
  const [hint, setHint] = useState(false);
  const [onBookPage, setOnBookPage] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [chipList, setChipList] = useState<Chip[]>([]);
  const [placeholder, setPlaceholder] = useState("Type a message…");
  const [input, setInput] = useState("");

  const days = useMemo(makeDays, []);
  const SLOTS = slots;
  const WA = whatsappNumber;

  const C = useRef<ChatState>({
    step: "menu", who: null, name: "", age: "", level: null, goal: null,
    day: null, slot: null, code: defaultCountryCode, phone: "", edit: false, back: null,
  }).current;
  const queue = useRef<Promise<void>>(Promise.resolve());
  const nextId = useRef(0);
  const msgCount = useRef(0);
  const openRef = useRef(false);
  const msgsEl = useRef<HTMLDivElement>(null);
  const inputEl = useRef<HTMLInputElement>(null);
  const fabEl = useRef<HTMLButtonElement>(null);

  /* ---- message primitives ---- */
  const user = (t: string) => {
    msgCount.current++;
    setMsgs((m) => [...m, { id: ++nextId.current, from: "me", content: t }]);
  };
  const bot = (html: string) => {
    msgCount.current++;
    queue.current = queue.current.then(
      () =>
        new Promise<void>((res) => {
          const id = ++nextId.current;
          setMsgs((m) => [...m, { id, from: "bot", content: "", typing: true }]);
          setTimeout(
            () => {
              setMsgs((m) => m.map((x) => (x.id === id ? { ...x, typing: false, content: html } : x)));
              res();
            },
            reducedMotion() ? 0 : Math.min(900, 350 + html.length * 4),
          );
        }),
    );
    return queue.current;
  };
  const chips = (list: Chip[], ph?: string) => {
    void queue.current.then(() => {
      setChipList(list);
      setPlaceholder(ph || "Type a message…");
    });
  };
  const say = (h: string, list: Chip[] = [], ph?: string) => {
    void bot(h);
    chips(list, ph);
  };

  /* ---- labels ---- */
  const dayLabel = (j: number) =>
    j === 0 ? "Tomorrow" : days[j].toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" });
  const slotLabel = () =>
    `${days[C.day!].toLocaleDateString([], { weekday: "long", day: "numeric", month: "long" })}, ${fmtT(days[C.day!], C.slot!)}`;

  const menu = (first?: boolean) =>
    say(
      first
        ? `Hi! 👋 I'm the Pawnsposes assistant. Your <b>first 30-minute demo class is free</b>. I can book it for you in about a minute.<br>What would you like to do?`
        : "Anything else I can help with?",
      MENU,
    );

  /* ---- booking steps ---- */
  function ask(step: Step) {
    C.step = step;
    const TZ = timeZone();
    if (step === "who") say("Great! Who is the class for?", [["My child", "who:child"], ["Me", "who:me"]]);
    if (step === "name")
      say(C.who === "me" ? "What's your first name?" : "What's your child's first name?", [], "Type the first name…");
    if (step === "age")
      say(
        `How old is ${esc(C.name)}?`,
        [["5–7", "age:6"], ["8–10", "age:9"], ["11–13", "age:12"], ["14–17", "age:15"]],
        "Type the age, for example 9",
      );
    if (step === "level")
      say(
        `How well ${C.who === "me" ? "do you" : "does " + esc(C.name)} play right now?`,
        Object.entries(LV).map(([k, t]) => [t, "level:" + k] as Chip),
      );
    if (step === "goal") say(`What's the main goal?`, Object.entries(GL).map(([k, t]) => [t, "goal:" + k] as Chip));
    if (step === "day")
      say(
        `Which day suits ${C.who === "me" ? "you" : "you best"} for the free class?`,
        days.map((_, j) => [dayLabel(j), "day:" + j] as Chip),
      );
    if (step === "slot")
      say(
        `What time ${C.day === 0 ? "tomorrow" : "on " + dayLabel(C.day!)}? <span class="cb-s">Times are in ${esc(TZ)}.</span>`,
        SLOTS.map((h) => [fmtT(days[C.day!], h), "slot:" + h] as Chip).concat([["Another day", "back:day"]]),
      );
    if (step === "phone")
      say(
        `Last step: what's ${C.who === "me" ? "your" : "a parent's"} WhatsApp number? We use it only to confirm the class.<span class="cb-s">Outside India? Start with your country code, like +44.</span>`,
        [],
        "WhatsApp number, e.g. 98765 43210",
      );
    if (step === "sum") summary();
  }
  const ORDER = (): Step[] =>
    C.who === "me"
      ? ["who", "name", "level", "goal", "day", "slot", "phone"]
      : ["who", "name", "age", "level", "goal", "day", "slot", "phone"];
  function next(after: Step) {
    if (C.edit) {
      C.edit = false;
      return ask("sum");
    }
    const o = ORDER();
    ask(o[o.indexOf(after) + 1] || "sum");
  }
  function summary() {
    C.step = "sum";
    const rows: [string, string][] = [
      ["Student", `${C.name}${C.who === "me" ? "" : `, ${C.age}`}`],
      ["Level", LV[C.level!]],
      ["Goal", GL[C.goal!]],
      ["Class", `${slotLabel()} (${timeZone()})`],
      ["WhatsApp", `${C.code} ${C.phone}`],
    ];
    say(
      `Here's your free class:<div class="cb-sum">${rows
        .map(([k, v]) => `<div><span>${k}</span><b>${esc(v)}</b></div>`)
        .join("")}</div>Tap <b>Confirm on WhatsApp</b>. WhatsApp opens with everything filled in. Press send, and our team will reach you in a few hours.`,
      [["Confirm on WhatsApp", "confirm"], ["Change something", "edit"]],
    );
  }
  function confirm() {
    const TZ = timeZone();
    const d = new Date(days[C.day!]);
    d.setHours(C.slot!);
    const txt = `Hi Pawnsposes! I'd like to book a free class.\nStudent: ${C.name}${C.who === "me" ? " (adult)" : ", " + C.age}\nLevel: ${LV[C.level!]}\nGoal: ${GL[C.goal!]}\nTime: ${d.toLocaleString([], { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })} (${TZ})\nWhatsApp: ${C.code} ${C.phone}`;
    const waUrl = `https://wa.me/${WA}?text=${encodeURIComponent(txt)}`;
    const a = document.createElement("a");
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    const booking: PawnsposesBooking = {
      who: C.who!, name: C.name, age: C.age, level: C.level!, goal: C.goal!,
      code: C.code, phone: C.phone, at: d.toISOString(), timeZone: TZ, message: txt,
    };
    store.set("booking", booking);
    try {
      onBooked?.(booking);
    } catch (e) {
      console.error("PawnsposesChat onBooked failed", e);
    }
    const end = new Date(d.getTime() + 30 * 60000);
    const g = (t: Date) => t.toISOString().replace(/[-:]|\.\d{3}/g, "");
    C.step = "done";
    say(
      `🎉 Done! Your details are on their way to our team. WhatsApp should now be open too: <b>press send</b> there.<br><br>If WhatsApp didn't open, <a href="${waUrl}" target="_blank" rel="noopener">tap here</a>.`,
      [["Add to my calendar", "cal:" + `${g(d)}/${g(end)}`], ["Try a free lesson meanwhile", "go:learn"], ["Book for someone else", "book"]],
    );
    confetti();
  }

  /* ---- understanding free text ---- */
  const FAQ: Record<FaqKey, string> = {
    free: "Yes! Your <b>first 30-minute demo class is free</b>.",
    human: `Of course. You can message a coach directly on WhatsApp: <a href="https://wa.me/${esc(WA)}" target="_blank" rel="noopener">${esc(whatsappDisplay)}</a>, or email <a href="mailto:${esc(email)}">${esc(email)}</a>.`,
  };
  const INTENTS: [FaqKey, RegExp][] = [
    ["human", /whats ?app|\bcall\b|phone number|human|talk to|speak|contact|email|coach directly|refund|cancel|reschedul/],
    ["free", /\b(free|demo|trial|price|prices|cost|fees?|charges?|paid|pay)\b|how much|₹|\$/],
  ];
  function intent(t: string): FaqKey | "hi" | "thanks" | "book" | null {
    const s = t.toLowerCase();
    if (/^(hi|hey|hello|namaste|good (morning|evening|afternoon))\b/.test(s)) return "hi";
    if (/\b(thanks?|thank you|thx|great|cool|ok|okay)\b/.test(s) && s.length < 25) return "thanks";
    if (/\b(book|booking|sign ?up|join|enrol|enroll|start|schedule a|want (a|to)|yes)\b/.test(s) && !/price|cost|how much/.test(s))
      return "book";
    for (const [k, r] of INTENTS) if (r.test(s)) return k;
    return null;
  }
  function faq(k: FaqKey, resume: boolean) {
    void bot(FAQ[k]);
    if (resume) {
      void bot(`Now, back to your booking 👇`);
      ask(C.step);
      return;
    }
    chips([["Book a free class", "book"], k === "free" ? ["Talk to a coach", "faq:human"] : ["Ask something else", "menu"]]);
  }
  const parseAge = (t: string) => {
    const m = t.match(/\d{1,2}/);
    return m ? +m[0] : null;
  };
  function parseDay(t: string) {
    const s = t.toLowerCase();
    if (/tomorrow|tmrw|tmr/.test(s)) return 0;
    for (let j = 0; j < days.length; j++) {
      const w = days[j].toLocaleDateString("en", { weekday: "long" }).toLowerCase();
      if (s.includes(w) || s.includes(w.slice(0, 3))) return j;
      if (new RegExp(`\\b${days[j].getDate()}\\b`).test(s)) return j;
    }
    return null;
  }
  function parseSlot(t: string) {
    const s = t.toLowerCase().replace(/\s/g, "");
    const m = s.match(/(\d{1,2})(?::(\d{2}))?(am|pm)?/);
    if (!m) {
      if (/morning/.test(s)) return SLOTS[0];
      if (/afternoon/.test(s)) return 15;
      if (/evening|night/.test(s)) return 18;
      return null;
    }
    let h = +m[1];
    if (m[3] === "pm" && h < 12) h += 12;
    if (!m[3] && h <= 7) h += 12;
    return SLOTS.includes(h) ? h : null;
  }
  function parsePhone(t: string) {
    let s = t.trim().replace(/[^\d+]/g, "");
    if (s.startsWith("00")) s = "+" + s.slice(2);
    let code = C.code;
    if (s.startsWith("+")) {
      code = CODES.find((c) => s.startsWith(c)) || "+" + s.slice(1, 3);
      s = s.slice(code.length);
    } else if (s.length === 11 && s.startsWith("0")) s = s.slice(1);
    return s.length >= 7 && s.length <= 12 ? { code, phone: s } : null;
  }
  function pick<K extends string>(t: string, map: [K, RegExp][]): K | null {
    const s = t.toLowerCase();
    for (const [k, r] of map) if (r.test(s)) return k;
    return null;
  }

  function navigate(href: string) {
    if (onNavigate) onNavigate(href);
    else window.location.href = href;
    if (window.innerWidth < 760) close();
  }

  function handle(v: string) {
    if (v === "menu") return menu();
    if (v === "book") {
      Object.assign(C, { who: null, name: "", age: "", level: null, goal: null, day: null, slot: null, edit: false });
      return ask("who");
    }
    if (v === "confirm") return confirm();
    if (v === "edit") {
      C.step = "edit";
      return say("What would you like to change?", [
        ["Name", "e:name"],
        ...(C.who === "me" ? [] : ([["Age", "e:age"]] as Chip[])),
        ["Level", "e:level"],
        ["Goal", "e:goal"],
        ["Day and time", "e:day"],
        ["WhatsApp number", "e:phone"],
        ["Nothing, looks good", "e:sum"],
      ]);
    }
    if (v.startsWith("e:")) {
      const f = v.slice(2) as Step;
      if (f === "sum") return summary();
      if (f === "day") {
        C.edit = false;
        ask("day");
        C.back = "sum";
        return;
      }
      C.edit = true;
      return ask(f);
    }
    if (v.startsWith("faq:")) return faq(v.slice(4) as FaqKey, false);
    if (v.startsWith("go:")) return navigate(v.slice(3) === "learn" ? learnHref : v.slice(3));
    if (v.startsWith("cal:")) {
      window.open(
        `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Pawnsposes free chess class")}&dates=${v.slice(4)}&details=${encodeURIComponent("Free 30-minute class with a Pawnsposes coach.")}`,
        "_blank",
        "noopener",
      );
      return say("Added. See you in class! ♟️", [["Ask something else", "menu"]]);
    }
    if (v.startsWith("back:")) return ask(v.slice(5) as Step);
    const [k, val] = v.split(":");
    if (k === "who") { C.who = val as Who; return next("who"); }
    if (k === "age") { C.age = val; return next("age"); }
    if (k === "level") { C.level = val as Level; return next("level"); }
    if (k === "goal") { C.goal = val as Goal; return next("goal"); }
    if (k === "day") { C.day = +val; C.slot = null; return ask("slot"); }
    if (k === "slot") {
      C.slot = +val;
      if (C.edit || C.back === "sum" || C.phone) {
        C.back = null;
        C.edit = false;
        return ask("sum");
      }
      return next("slot");
    }
  }

  const TIME_RE = /\d{1,2}\s*(am|pm|:\d)|morning|afternoon|evening|night/i;

  function text(t: string) {
    const st = C.step;
    const it = intent(t);
    if (it === "hi" && !["name", "phone"].includes(st)) {
      void bot("Hello! 😊");
      return st === "menu" || st === "done" ? menu() : ask(st);
    }
    if (it === "thanks" && ["menu", "done", "faq"].includes(st))
      return say("You're welcome! Good luck at the board ♟️", [["Book a free class", "book"], ["Ask something else", "menu"]]);
    const inFlow = !["menu", "done", "edit"].includes(st);
    const isQ = /\?\s*$/.test(t) || /^(what|how|do|does|can|is|are|when|where|why|which|will|who)\b/i.test(t.trim());
    const isFaq = (x: typeof it): x is FaqKey => !!x && x in FAQ;
    if (inFlow) {
      if (isQ && isFaq(it)) return faq(it, true);
      if (st === "who") {
        const w = pick<Who>(t, [
          ["me", /\b(me|myself|i am|adult|for me)\b/],
          ["child", /child|kid|son|daughter|boy|girl|my (little|nephew|niece)/],
        ]);
        if (w) {
          C.who = w;
          void bot(w === "me" ? "Got it, the class is for you." : "Got it, the class is for your child.");
          return next("who");
        }
      }
      if (st === "name") {
        const cleaned = t.trim().replace(/^(my name is|name is|i am|i'm|it's|its|he is|she is)\s+/i, "");
        const isName =
          /^[\p{L} .'-]{1,40}$/u.test(cleaned) &&
          cleaned.split(/\s+/).length <= 3 &&
          !/\b(book|price|cost|free|demo|class|coach|whatsapp|help|menu)\b/i.test(cleaned);
        if (isName) {
          C.name = cleaned.split(/\s+/)[0].replace(/^\p{L}/u, (c) => c.toUpperCase());
          return next("name");
        }
      }
      if (st === "age") {
        const a = parseAge(t);
        if (a != null) {
          if (a < 4 || a > 99) return say("Hmm, that age looks unusual. Please type the age in years, for example 9.", [], "Age in years");
          C.age = String(a);
          if (a >= 18 && C.who === "child") C.who = "me";
          return next("age");
        }
      }
      if (st === "level") {
        const l = pick<Level>(t, [
          ["new", /new|never|beginner|start|zero/],
          ["moves", /moves|home|basic|know/],
          ["online", /online|chess\.?com|lichess|app/],
          ["tour", /tournament|rated|rating|fide|club/],
        ]);
        if (l) {
          C.level = l;
          void bot(`Got it: <b>${LV[l]}</b>.`);
          return next("level");
        }
      }
      if (st === "goal") {
        const g = pick<Goal>(t, [
          ["fun", /fun|enjoy|hobby|learn/],
          ["rating", /rating|improve|better|elo/],
          ["tour", /tournament|win|compet/],
          ["school", /school|club|team/],
        ]);
        if (g) {
          C.goal = g;
          void bot(`Got it: <b>${GL[g]}</b>.`);
          return next("goal");
        }
      }
      if (st === "day") {
        const d = parseDay(t);
        if (d != null) {
          C.day = d;
          C.slot = null;
          const h = TIME_RE.test(t) ? parseSlot(t) : null;
          if (h != null) {
            C.slot = h;
            void bot(`Got it: <b>${slotLabel()}</b>.`);
            if (C.phone) return ask("sum");
            return next("slot");
          }
          return ask("slot");
        }
      }
      if (st === "slot") {
        const d = parseDay(t);
        const hasT = TIME_RE.test(t);
        if (d != null) {
          C.day = d;
          if (!hasT) return ask("slot");
        }
        const h = hasT ? parseSlot(t) : null;
        if (h != null) {
          C.slot = h;
          if (C.edit || C.back === "sum" || C.phone) {
            C.back = null;
            C.edit = false;
            return ask("sum");
          }
          return next("slot");
        }
        if (/\d/.test(t))
          return say(
            `That time isn't available. Free classes run from ${fmtT(days[C.day!], SLOTS[0])} to ${fmtT(days[C.day!], SLOTS[SLOTS.length - 1])}. Please pick one of these:`,
            SLOTS.map((hh) => [fmtT(days[C.day!], hh), "slot:" + hh] as Chip),
          );
      }
      if (st === "phone") {
        const p = parsePhone(t);
        if (p) {
          C.code = p.code;
          C.phone = p.phone;
          return next("phone");
        }
        if (!it)
          return say(
            "That doesn't look like a phone number. Please type the WhatsApp number, for example 98765 43210 (or +44 7700 900123 outside India).",
            [],
            "WhatsApp number",
          );
      }
      if (st === "sum" && /^(yes|confirm|ok|book|done|go)/i.test(t)) return confirm();
      if (isFaq(it)) return faq(it, true);
      void bot("Sorry, I didn't quite get that.");
      return ask(st);
    }
    if (it === "book") return handle("book");
    if (isFaq(it)) {
      C.step = "faq";
      return faq(it, false);
    }
    C.step = "faq";
    say(
      "I'm not sure about that one yet. I can book a free class for you, or you can ask a coach directly on WhatsApp.",
      [["Book a free class", "book"], ["Talk to a coach", "faq:human"]],
    );
  }

  /* ---- open / close ---- */
  function openChat() {
    openRef.current = true;
    setOpen(true);
    setSeen(true);
    setHint(false);
    store.set("cbSeen", 1);
    if (!msgCount.current) {
      const b = store.get<PawnsposesBooking | null>("booking", null);
      if (b && b.at && new Date(b.at) > new Date()) {
        void bot(
          `Welcome back! Your free class is booked for <b>${new Date(b.at).toLocaleString([], { weekday: "long", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</b>.`,
        );
        chips([["Book for someone else", "book"], ["Change the time", "faq:human"], ["Ask a question", "menu"]]);
      } else menu(true);
    }
    setTimeout(() => {
      if (window.innerWidth > 760) inputEl.current?.focus();
    }, 80);
  }
  function close() {
    openRef.current = false;
    setOpen(false);
    setTimeout(() => fabEl.current?.focus(), 0);
  }
  function send(t: string) {
    setChipList([]);
    user(t);
    text(t);
  }

  // Latest versions of the handlers for effects / imperative handle (state lives in refs, so this is safe).
  const api = useRef({ openChat, close, send });
  api.current = { openChat, close, send };
  useImperativeHandle(ref, () => ({
    open: () => api.current.openChat(),
    close: () => api.current.close(),
    send: (t: string) => api.current.send(t),
  }), []);

  /* ---- effects ---- */
  useEffect(() => {
    setSeen(!!store.get("cbSeen", 0));
    const checkBook = () =>
      setOnBookPage(/^#?\/?book/.test(window.location.hash) || /\/book(\/|$)/.test(window.location.pathname));
    checkBook();
    window.addEventListener("hashchange", checkBook);
    window.addEventListener("popstate", checkBook);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openRef.current) api.current.close();
    };
    window.addEventListener("keydown", onKey);
    const timer = setTimeout(() => {
      if (!openRef.current) setHint(true);
    }, hintDelaySeconds * 1000);
    return () => {
      window.removeEventListener("hashchange", checkBook);
      window.removeEventListener("popstate", checkBook);
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, [hintDelaySeconds]);

  useEffect(() => {
    const el = msgsEl.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, chipList, open]);

  const onSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const t = input.trim();
      if (!t) return;
      setInput("");
      api.current.send(t);
    },
    [input],
  );

  const showHint = hint && !open && !hideHint && !onBookPage;

  return (
    <div className={`cb${seen ? " seen" : ""}${open ? " on" : ""}`}>
      {showHint && (
        <div className="cb-hint" onClick={() => openChat()}>
          <button
            type="button"
            className="cb-hx"
            aria-label="Dismiss"
            onClick={(e) => {
              e.stopPropagation();
              setHint(false);
            }}
          >
            <IconX />
          </button>
          <b>Want a free class?</b>
          <span>I can book it with you in about a minute.</span>
        </div>
      )}

      <button
        ref={fabEl}
        type="button"
        className="cb-fab"
        aria-label="Open chat: book a free class"
        aria-expanded={open}
        onClick={() => (open ? close() : openChat())}
      >
        <span className="cb-ring" />
        <FabIcon />
        <span className="cb-dot" />
      </button>

      {open && (
        <div className="cb-panel" role="dialog" aria-modal="false" aria-label="Pawnsposes assistant">
          <div className="cb-head">
            <span className="cb-av">
              <LogoMark />
            </span>
            <div>
              <b>Pawnsposes assistant</b>
              <small>
                <i />
                Books your free class in about a minute
              </small>
            </div>
            <button type="button" className="cb-x" aria-label="Close chat" onClick={close}>
              <IconX />
            </button>
          </div>

          <div className="cb-msgs" ref={msgsEl} aria-live="polite">
            {msgs.map((m) =>
              m.from === "me" ? (
                <div key={m.id} className="cb-m me">
                  {m.content}
                </div>
              ) : m.typing ? (
                <div key={m.id} className="cb-m bot typing">
                  <i />
                  <i />
                  <i />
                </div>
              ) : (
                <div key={m.id} className="cb-m bot" dangerouslySetInnerHTML={{ __html: m.content }} />
              ),
            )}
          </div>

          <div className="cb-chips">
            {chipList.map(([t, v], i) => (
              <button
                key={v + i}
                type="button"
                className={`cb-c${i === 0 && chipList.length > 1 && v !== "back" ? " pri" : ""}`}
                onClick={() => {
                  setChipList([]);
                  user(t);
                  handle(v);
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <form className="cb-in" autoComplete="off" onSubmit={onSubmit}>
            <input
              ref={inputEl}
              aria-label="Type a message"
              placeholder={placeholder}
              enterKeyHint="send"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" aria-label="Send">
              <IconArrow />
            </button>
          </form>
        </div>
      )}
    </div>
  );
});

export default PawnsposesChat;
