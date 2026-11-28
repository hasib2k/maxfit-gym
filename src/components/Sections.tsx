"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { admission, gallery, gym, off, plans, services, taka } from "@/content/gym";
import { Icon, type IconName } from "./icons";
import { E, Label, LogoMark, MarqueeBand, Panel, Rise, SplitWords, Tile, WhatsAppForm, pad, useMedia, useReduced } from "./parts";
import { useGallery } from "./Gallery";
import { NAV } from "./Chrome";

const ICONS: IconName[] = ["dumbbell", "bolt", "flame", "heart", "pulse", "leaf", "user"];
const wa = (text: string) => `${gym.whatsappHref}?text=${encodeURIComponent(text)}`;

/* Photo with a slow zoom on hover and a parallax drift while scrolling. */
function Photo({ src, alt = "", className = "", pos = "center" }: { src: string; alt?: string; className?: string; pos?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <div ref={ref} className={`group relative overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} style={{ y, objectPosition: pos }} className="absolute inset-[-8%_0] h-[116%] w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
    </div>
  );
}

/* ---------- 1. two image cards ---------- */
export function Cards() {
  const cards = [
    { title: "Biggest AC gym in Badda", body: "A big, fully air-conditioned floor with wooden flooring, neon lights and plenty of machines, so you never wait long.", cta: "See the floor", href: "#floor", img: "/gym/mural-floor.jpg", pos: "50% 50%" },
    { title: `${taka(plans[0].offer)} a month`, body: "Premium gym, honest price. Members on Google call it good value for the fee. Offers on longer plans too.", cta: "See the plans", href: "#plans", img: "/gym/corridor.jpg", pos: "50% 50%" },
  ];
  return (
    <Panel tone="dark" className="px-4 pt-6 pb-20 md:px-6 md:pb-24" label="Highlights">
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((c, i) => (
          <Rise key={c.title} delay={i * 0.08} className="flex flex-col gap-5">
            <Photo src={c.img} pos={c.pos} className="aspect-[16/9] rounded-[28px] bg-[var(--card)]" />
            <h2 className="display text-[clamp(24px,2.4vw,38px)]">{c.title}</h2>
            <p className="max-w-[36em] text-[16px] text-[var(--muted)]">{c.body}</p>
            <a href={c.href} className="pill pill-accent w-full">{c.cta}</a>
          </Rise>
        ))}
      </div>
    </Panel>
  );
}

export const Marquee1 = () => <MarqueeBand words={["Commit to be fit", "Fully AC", "No pain no gain", "Uttor Badda"]} />;
export const Marquee2 = () => <MarqueeBand reverse words={["GM Plaza", "Tetultola Road", "7 AM – 11 PM", "Rated 4.6"]} />;

/* ---------- 2. about ---------- */
export function About() {
  return (
    <Panel tone="dark" id="about" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="About">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <Label icon="sparkle">About</Label>
        <p className="text-[clamp(22px,2.5vw,40px)] leading-[1.15] font-extrabold tracking-[-0.01em] text-white/90 uppercase">
          <SplitWords text="MaxFit Gym is the biggest premium AC gym in Badda: a huge, spotless, fully air-conditioned floor, loads of machines and free weights, friendly trainers, and a price that makes sense." />
        </p>
      </div>
      <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <Label icon="whatsapp">Talk to the front desk</Label>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="grid grid-cols-3 gap-3">
            {[[String(gym.rating), "Google rating"], [String(gym.reviews), "Reviews"], ["100%", "AC floor"]].map(([n, l], i) => (
              <Rise key={l} delay={i * 0.06} className="rounded-[22px] bg-[var(--card)] p-4">
                <p className="display text-[clamp(26px,2.4vw,40px)] text-[var(--accent)]">{n}</p>
                <p className="mt-2 text-[12px] font-semibold text-[var(--muted)] uppercase">{l}</p>
              </Rise>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-[16px] leading-[1.7] text-[var(--muted)]">
              Ask about the current offer, a plan or a first visit. Type your name and we will open WhatsApp with the message ready to send.
            </p>
            <WhatsAppForm placeholder="Your name" cta="Ask on WhatsApp" message={(n) => `Hi MaxFit Gym! ${n ? `I'm ${n}. ` : ""}I'd like to know about membership.`} />
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* ---------- 3. programs: stacked accordion cards ---------- */
export function Programs() {
  return (
    <Panel tone="paper" id="programs" className="px-3 pt-14 pb-20 md:px-6 md:pt-16 md:pb-24" label="Programs">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 px-2">
        <h2 className="display text-[clamp(40px,6vw,96px)]"><SplitWords text="Programs" /></h2>
        <p className="max-w-[28em] text-[16px] text-[var(--muted-paper)]">Muscle gain, strength, fat loss, cardio, HIIT and yoga, all on one air-conditioned floor in Uttor Badda.</p>
      </div>
      <div className="acc flex flex-col gap-3">
        {services.map((f, i) => (
          <details key={f.title} name="program" open={i === 0} className="group rounded-[28px] bg-white text-[var(--on-paper)] transition-colors hover:bg-[#fbfbfb]">
            <summary className="flex items-center gap-4 p-4 md:gap-6 md:p-5">
              <Tile icon={ICONS[i]} className="size-12 transition-transform duration-500 group-open:rotate-[-8deg] md:size-16" size={24} />
              <h3 className="display flex-1 text-[clamp(20px,3.6vw,56px)]">{f.title}</h3>
              <span className="display text-[clamp(24px,3.6vw,56px)] text-black/10">{pad(i + 1)}</span>
            </summary>
            <div className="grid gap-6 px-4 pb-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10 md:px-5 md:pb-5">
              <div className="flex flex-col gap-5">
                <p className="flex items-center gap-2.5 border-b border-black/10 pb-4 text-[13px] font-semibold tracking-[0.04em] text-[var(--muted-paper)] uppercase">
                  <Icon name="bolt" size={14} className="text-black" /> {f.tag}
                </p>
                <p className="text-[16px] leading-[1.7]">{f.body}</p>
                <ul className="flex flex-col gap-2.5">
                  {f.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-[15px] font-medium">
                      <span className="grid size-6 place-items-center rounded-[7px] bg-[var(--accent)]"><Icon name="check" size={13} strokeWidth={3} /></span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a href={wa(`Hi MaxFit Gym! I'd like to know about ${f.title.toLowerCase()}.`)} target="_blank" rel="noopener" className="pill pill-dark mt-auto justify-between">
                  Ask about {f.title.toLowerCase()}
                  <span className="grid size-7 place-items-center rounded-full bg-[var(--accent)] text-black"><Icon name="arrowUR" size={14} /></span>
                </a>
              </div>
              <div className="relative min-h-[260px] overflow-hidden rounded-[24px] bg-black md:min-h-[360px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.image} alt="" className="absolute inset-0 size-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="50" y1="0" x2="50" y2="100" stroke="#dafe20" strokeOpacity=".5" strokeWidth="1" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="display absolute bottom-4 left-4 rounded-full bg-[var(--accent)] px-4 py-2 text-[12px] text-black">{f.tag}</span>
              </div>
            </div>
          </details>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- 3b. fully AC: a thermostat that cools as you scroll in ---------- */
function Thermostat() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const [t, setT] = useState(34);
  useMotionValueEvent(scrollYProgress, "change", (v) => setT(Math.round(34 - Math.min(1, Math.max(0, v)) * 12)));
  const pct = (34 - t) / 12;
  const R = 120;
  const C = 2 * Math.PI * R * 0.75;
  return (
    <div ref={ref} className="relative w-full max-w-[420px]">
      <svg viewBox="0 0 300 300" className="w-full" aria-hidden="true">
        <circle cx="150" cy="150" r="146" fill="#111" stroke="rgba(255,255,255,.08)" />
        <g transform="rotate(135 150 150)">
          <circle cx="150" cy="150" r={R} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="18" strokeDasharray={`${C} 999`} strokeLinecap="round" />
          <circle cx="150" cy="150" r={R} fill="none" stroke="#dafe20" strokeWidth="18" strokeDasharray={`${C * (0.15 + pct * 0.85)} 999`} strokeLinecap="round" style={{ transition: "stroke-dasharray .3s" }} />
        </g>
        {Array.from({ length: 28 }, (_, i) => {
          const a = ((135 + i * (270 / 27)) * Math.PI) / 180;
          return <line key={i} x1={150 + Math.cos(a) * 98} y1={150 + Math.sin(a) * 98} x2={150 + Math.cos(a) * (i % 3 ? 92 : 86)} y2={150 + Math.sin(a) * (i % 3 ? 92 : 86)} stroke="rgba(255,255,255,.25)" strokeWidth={i % 3 ? 1 : 2} strokeLinecap="round" />;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-[11px] font-bold tracking-[0.14em] text-white/50 uppercase">{t > 24 ? "Outside" : "Inside MaxFit"}</p>
        <p className="display text-[clamp(64px,9vw,96px)] leading-none text-white tabular-nums">{t}°</p>
        <p className={`mt-1 text-[12px] font-bold uppercase ${t > 24 ? "text-white/40" : "text-[var(--accent)]"}`}>{t > 24 ? "Dhaka heat" : "AC on"}</p>
      </div>
      {/* cool air lines */}
      {!useReduced() && [0, 1, 2].map((i) => (
        <motion.i key={i} aria-hidden="true" className="absolute left-1/2 h-[2px] w-24 -translate-x-1/2 rounded-full bg-[var(--accent)]/60"
          style={{ top: `${18 + i * 4}%` }} animate={{ opacity: [0, pct, 0], x: ["-80%", "-20%"] }} transition={{ duration: 2.4, delay: i * 0.5, repeat: Infinity, ease: "easeOut" }} />
      ))}
    </div>
  );
}

export function Cool() {
  const perks: [string, string, IconName][] = [
    ["Fully air-conditioned", "Every corner of the floor, all day", "sparkle"],
    ["Spotless & maintained", "Members say it's always clean", "shield"],
    ["Big, open floor", "Room to train even at peak time", "grid"],
    ["Lockers", "Keep your things safe while you train", "target"],
    ["Friendly trainers", "On the floor to help and spot", "users"],
    ["Gents dedicated", "A focused, men-only gym", "user"],
  ];
  return (
    <Panel tone="dark" id="ac" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-28" label="Fully AC">
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-8">
          <Label icon="sparkle">Premium AC gym</Label>
          <h2 className="display text-[clamp(52px,9vw,150px)]">
            <span className="block text-white"><SplitWords text="Stay" /></span>
            <span className="block text-[var(--accent)]"><SplitWords text="Cool" delay={0.1} /></span>
          </h2>
          <p className="max-w-[34em] text-[17px] leading-[1.75] text-[var(--muted)]">
            Dhaka is hot. MaxFit isn&apos;t. The whole floor is air-conditioned, so you can push harder and train longer, all year round.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {perks.map(([t, d, ic], i) => (
              <Rise key={t} delay={i * 0.05} className="flex items-start gap-4 rounded-[22px] bg-[var(--card)] p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-[var(--accent)] text-black"><Icon name={ic} size={18} /></span>
                <span><span className="block text-[15px] font-bold">{t}</span><span className="text-[13px] text-[var(--muted)]">{d}</span></span>
              </Rise>
            ))}
          </div>
        </div>
        <Rise className="flex flex-col items-center gap-6 rounded-[32px] bg-[#0b0b0b] p-6 ring-1 ring-white/10 md:p-10">
          <Thermostat />
          <p className="text-center text-[14px] text-[var(--muted)]">Scroll in and feel the AC kick in.</p>
        </Rise>
      </div>
    </Panel>
  );
}

/* ---------- 4. membership plans (from the gym's own posters) ---------- */
export function Plans() {
  return (
    <Panel tone="paper2" id="plans" className="px-3 pt-14 pb-20 md:px-6 md:pt-16 md:pb-24" label="Membership plans">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 px-2">
        <div className="flex flex-col gap-4">
          <Label tone="paper" icon="flame">Current offers</Label>
          <h2 className="display text-[clamp(40px,6vw,96px)]"><SplitWords text="Membership" /></h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {["Fully AC", "Lockers", "Trainers", `Admission ${taka(admission)}`].map((t) => (
            <span key={t} className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-bold">
              <span className="grid size-5 place-items-center rounded-full bg-[var(--accent)]"><Icon name="check" size={11} strokeWidth={3.4} /></span>{t}
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {plans.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: i * 0.08, ease: E }}
            className={`group relative flex flex-col gap-6 overflow-hidden rounded-[28px] p-7 transition-transform duration-500 hover:-translate-y-1.5 ${p.best ? "bg-black text-white md:-my-3 md:py-10" : "bg-white"}`}>
            {p.best && <div aria-hidden="true" className="absolute -top-16 -right-16 size-48 rounded-full bg-[var(--accent)] opacity-30 blur-[60px]" />}
            <div className="relative flex items-start justify-between gap-3">
              <div>
                <p className="display text-[clamp(26px,2.4vw,38px)]">{p.name}</p>
                <p className={`mt-1 text-[13px] font-semibold ${p.best ? "text-white/60" : "text-[var(--muted-paper)]"}`}>{p.tag}</p>
              </div>
              <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[var(--accent)] text-center text-[12px] leading-[1.05] font-extrabold text-black uppercase">{off(p)}%<br />off</span>
            </div>
            <div className="relative mt-auto flex flex-col gap-1">
              <span className={`text-[16px] font-semibold line-through ${p.best ? "text-white/40" : "text-black/35"}`}>{taka(p.regular)}</span>
              <span className={`display text-[clamp(44px,4vw,64px)] leading-none ${p.best ? "text-[var(--accent)]" : ""}`}>{taka(p.offer)}</span>
              <span className={`text-[13px] font-medium ${p.best ? "text-white/60" : "text-[var(--muted-paper)]"}`}>Save {taka(p.regular - p.offer)}</span>
            </div>
            <a href={wa(`Hi MaxFit Gym! I'd like the ${p.name} plan at ${taka(p.offer)}.`)} target="_blank" rel="noopener" className={`pill relative ${p.best ? "pill-accent" : "pill-dark"}`}>
              <Icon name="whatsapp" size={16} /> Book this plan
            </a>
          </motion.div>
        ))}
      </div>
      <p className="mt-6 px-2 text-[13px] text-[var(--muted-paper)]">Prices from the gym&apos;s recent offer posters; admission {taka(admission)} (often waived during offers). Offers are time-limited, so call {gym.phone} to confirm.</p>
    </Panel>
  );
}

/* ---------- 5. the floor: two information blocks ---------- */
export function Floor() {
  const equip: [string, IconName][] = [
    ["Plate-loaded SHUA machines", "dumbbell"],
    ["Squat and power racks", "dumbbell"],
    ["Free-weight room with cable crossover", "grid"],
    ["Treadmills, ellipticals and spin bikes", "heart"],
    ["Punching bag", "target"],
    ["Supplement shelf at reception", "leaf"],
  ];
  return (
    <Panel tone="paper" id="floor" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="The floor">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 className="display text-[clamp(30px,3.6vw,56px)]"><SplitWords text="Biggest floor in Badda" /></h2>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Photo src="/gym/floor-tall.jpg" className="aspect-[4/5] rounded-[28px] bg-black" />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-[16px] leading-[1.75] text-[var(--muted-paper)]">
            Polished wooden floors, a black ceiling with red and blue neon chevrons, mirror walls and the MaxFit mural at the end. Machines on one side, a free-weight room on the other, cardio by the windows.
          </p>
          <div className="grid grid-cols-2 border-y border-black/10">
            {[[String(gym.rating), "Average Google rating"], [String(gym.reviews), "Member reviews"]].map(([n, l], i) => (
              <div key={l} className={`flex flex-col gap-2 py-6 ${i ? "border-l border-black/10 pl-6" : "pr-6"}`}>
                <span className="display text-[clamp(36px,3.4vw,56px)] leading-none">{n}</span>
                <span className="text-[13px] font-medium text-[var(--muted-paper)]">{l}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-5 rounded-[24px] bg-[var(--paper-2)] p-6">
            <p className="text-[15px] font-semibold">See every corner before you come in: {gallery.length} photos from the gym.</p>
            <GalleryButton />
          </div>
        </div>
      </div>
      <div className="mt-20 grid gap-10 border-t border-black/10 pt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 className="display text-[clamp(30px,3.6vw,56px)]"><SplitWords text="What's on the floor" /></h2>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Photo src="/gym/plate-floor.jpg" className="aspect-[4/5] rounded-[28px] bg-black" />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-[16px] leading-[1.75] text-[var(--muted-paper)]">Loads of machines and free weights. Members on Google say it&apos;s clean, well maintained and the AC always works.</p>
          <ul className="flex flex-col">
            {equip.map(([pt, ic], i) => (
              <motion.li key={pt} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.6, ease: E }}
                className="grid grid-cols-[36px_minmax(0,1fr)] items-center gap-4 border-b border-black/10 py-4 text-[15px] font-medium">
                <span className="grid size-8 place-items-center rounded-[9px] bg-black text-[var(--accent)]"><Icon name={ic} size={15} /></span>
                {pt}
              </motion.li>
            ))}
          </ul>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["7 AM – 11 PM", `${gym.hours.days}`], [`${gym.hours.closed}`, "Closed"]].map(([n, l], i) => (
              <div key={n} className={`flex flex-col gap-2 rounded-[24px] p-6 ${i ? "bg-[var(--paper-2)]" : "bg-[var(--accent)]"}`}>
                <span className="display text-[clamp(22px,1.9vw,30px)] leading-none">{n}</span>
                <span className="text-[13px] font-semibold opacity-70">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function GalleryButton() {
  const open = useGallery();
  return (
    <button type="button" onClick={() => open(0)} className="pill pill-dark justify-between">
      Open the gallery
      <span className="grid size-7 place-items-center rounded-full bg-[var(--accent)] text-black"><Icon name="grid" size={13} /></span>
    </button>
  );
}

/* ---------- 6. lime call-to-action band ---------- */
export function Bait() {
  const open = useGallery();
  const run = Array.from({ length: 6 }, () => "Commit to be fit");
  return (
    <Panel tone="accent" className="pt-10 pb-20 md:pb-24" label="Commit to be fit">
      <div aria-hidden="true" className="overflow-hidden">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => <span key={k} className="display shrink-0 pr-[0.3em] text-[clamp(48px,7.5vw,120px)]">{run.join(" / ")} /</span>)}
        </div>
      </div>
      <div className="mt-10 grid gap-4 px-4 md:px-6 lg:grid-cols-2">
        <Rise className="flex flex-col gap-4">
          <button type="button" onClick={() => open(13)} aria-label="Open the gym gallery" className="group relative aspect-[16/9] overflow-hidden rounded-[28px] bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gym/celebration.jpg" alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-20 place-items-center rounded-full bg-[var(--accent)] text-black shadow-[0_10px_40px_rgba(0,0,0,.4)] transition-transform duration-500 group-hover:scale-110">
                <Icon name="grid" size={26} />
              </span>
            </span>
          </button>
          <WhatsAppForm dark={false} placeholder="Your name" cta="Send on WhatsApp" message={(n) => `Hi! ${n ? `I'm ${n}. ` : ""}What's the current membership offer?`} />
        </Rise>
        <Rise delay={0.08} className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4 px-2 py-3">
            <span className="flex items-center gap-3 text-[clamp(18px,1.8vw,26px)] font-extrabold uppercase"><Icon name="grid" size={20} /> The gallery</span>
            <button type="button" onClick={() => open(0)} className="flex items-center gap-3 text-[14px] font-bold">
              {gallery.length} photos <span className="grid size-10 place-items-center rounded-full bg-black text-[var(--accent)]"><Icon name="arrowUR" size={14} /></span>
            </button>
          </div>
          <div className="flex flex-col gap-3 rounded-[28px] bg-black p-5 text-white md:p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="display text-[clamp(22px,2.2vw,34px)]">Call the front desk</p>
              <Tile icon="phone" className="size-12" />
            </div>
            <a href={gym.phoneHref} className="flex items-center justify-between rounded-[18px] bg-white/[.06] px-4 py-4 text-[15px] font-bold transition-colors hover:bg-white/10">
              {gym.phone}<Icon name="phone" size={16} className="text-[var(--accent)]" />
            </a>
          </div>
          <div className="flex flex-1 flex-col gap-3 rounded-[28px] bg-black p-5 text-white md:p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="display text-[clamp(22px,2.2vw,34px)]">On offer</p>
              <Tile icon="dumbbell" className="size-12" />
            </div>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <span key={s.title} className="rounded-full bg-white/[.08] px-4 py-2 text-[13px] font-semibold">{s.title}</span>
              ))}
            </div>
          </div>
        </Rise>
      </div>
    </Panel>
  );
}

/* ---------- 7. statement + join form ---------- */
const GOALS = ["Muscle gain", "Fat loss", "Strength", "General fitness", "Cardio", "HIIT", "Yoga"];

function JoinForm() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState<string[]>([]);
  const [plan, setPlan] = useState("");
  const toggle = (g: string) => setGoal((o) => (o.includes(g) ? o.filter((x) => x !== g) : [...o, g]));
  const send = () => {
    const p = plans.find((x) => x.name === plan);
    const msg = `Hi MaxFit Gym! ${name ? `I'm ${name}. ` : ""}My goal: ${goal.join(", ") || "getting started"}. ${p ? `I'm interested in the ${p.name} plan (${taka(p.offer)}).` : "Which plan do you recommend?"}`;
    window.open(wa(msg), "_blank", "noopener");
  };
  const steps = ["Goal", "Plan", "Name"];
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex gap-3">
        {steps.map((s, i) => (
          <button key={s} type="button" onClick={() => setStep(i)} className="flex flex-1 flex-col gap-2 text-left">
            <span className={`text-[12px] font-bold uppercase ${i <= step ? "text-white" : "text-white/40"}`}>{pad(i + 1)} {s}</span>
            <span className="h-[2px] overflow-hidden rounded-full bg-white/15">
              <motion.i className="block h-full bg-[var(--accent)]" animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5, ease: E }} />
            </span>
          </button>
        ))}
      </div>
      <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: E }} className="flex min-h-[170px] flex-col gap-4">
        {step === 0 && (
          <>
            <p className="display text-[22px]">What is your goal?</p>
            <div className="flex flex-wrap gap-2">
              {GOALS.map((g) => (
                <button key={g} type="button" onClick={() => toggle(g)} aria-pressed={goal.includes(g)}
                  className={`rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors ${goal.includes(g) ? "bg-[var(--accent)] text-black" : "bg-white/[.07] hover:bg-white/[.12]"}`}>{g}</button>
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <p className="display text-[22px]">Pick a plan</p>
            <div className="grid grid-cols-3 gap-2">
              {plans.map((p) => (
                <button key={p.name} type="button" onClick={() => setPlan(p.name)} aria-pressed={plan === p.name}
                  className={`flex flex-col rounded-[18px] px-4 py-3 text-left transition-colors ${plan === p.name ? "bg-[var(--accent)] text-black" : "bg-white/[.07] hover:bg-white/[.12]"}`}>
                  <span className="text-[14px] font-bold">{p.name}</span>
                  <span className="text-[13px] opacity-75">{taka(p.offer)}</span>
                </button>
              ))}
            </div>
            <p className="text-[13px] text-[var(--muted)]">Admission {taka(admission)}, often waived during offers.</p>
          </>
        )}
        {step === 2 && (
          <>
            <p className="display text-[22px]">Your name</p>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" aria-label="Your name"
              className="h-14 rounded-full bg-white/[.07] px-6 text-[16px] outline-none focus:shadow-[0_0_0_2px_var(--accent)]" />
            <p className="text-[13px] text-[var(--muted)]">We open WhatsApp with your message ready. Nothing is stored on this site.</p>
          </>
        )}
      </motion.div>
      <div className="flex gap-2">
        {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="pill bg-white/[.07]">Back</button>}
        {step < 2 ? (
          <button type="button" onClick={() => setStep(step + 1)} className="pill pill-accent flex-1">Next</button>
        ) : (
          <button type="button" onClick={send} className="pill pill-accent flex-1"><Icon name="whatsapp" size={18} /> Send on WhatsApp</button>
        )}
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <Panel tone="dark" id="join" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="Join">
      <h2 className="display text-[clamp(42px,8.6vw,160px)] text-[var(--accent)]">
        <span className="block"><SplitWords text="Join the" /></span>
        <span className="flex flex-wrap items-center gap-x-[0.25em]">
          <motion.span initial={{ scale: 0.3, opacity: 0, rotate: -40 }} whileInView={{ scale: 1, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }}
            className="inline-grid size-[0.8em] place-items-center rounded-[22%] bg-[var(--card)]"><LogoMark className="h-[82%] w-auto" /></motion.span>
          <SplitWords text="MaxFit" delay={0.1} />
        </span>
        <span className="block"><SplitWords text="Family" delay={0.2} /></span>
      </h2>
      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-6">
          <p className="max-w-[30em] text-[17px] leading-[1.75] text-[var(--muted)]">
            Three quick taps and your message is ready for the front desk. Tell us your goal and the plan you like, and the team will get you started.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={gym.phoneHref} className="pill pill-accent"><Icon name="phone" size={16} /> {gym.phone}</a>
            <a href={gym.facebook} target="_blank" rel="noopener" className="pill bg-[var(--card)] hover:bg-[var(--card-2)]"><Icon name="facebook" size={16} /> Facebook</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[var(--card)]"><JoinForm /></div>
      </div>
    </Panel>
  );
}

/* ---------- 8. columns that slide sideways and over each other ---------- */
const COL_W = [0.3, 0.46, 0.34, 0.4]; // share of the viewport width
const STAGGER = 52;

function Column({ title, n, children, innerRef, z }: { title: string; n: number; children: React.ReactNode; innerRef?: (el: HTMLDivElement | null) => void; z: number }) {
  return (
    <div ref={innerRef} style={{ zIndex: z }}
      className="flex w-full shrink-0 flex-col gap-6 bg-white lg:absolute lg:inset-y-0 lg:left-0 lg:border-l lg:border-black/10 lg:px-10 lg:py-14 lg:shadow-[-30px_0_40px_-30px_rgba(0,0,0,.18)] lg:will-change-transform">
      <p className="flex items-center justify-between gap-4 text-[clamp(22px,1.9vw,30px)] leading-none font-extrabold uppercase">
        <span className="truncate">{title}</span>
        <span className="text-[13px] font-semibold text-[var(--muted-paper)]">{pad(n)}</span>
      </p>
      {children}
    </div>
  );
}

export function Columns() {
  const ref = useRef<HTMLElement>(null);
  const cols = useRef<(HTMLDivElement | null)[]>([]);
  const wide = useMedia("(min-width: 1024px)");
  const reduce = useReduced();
  const pin = wide && !reduce;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const layout = (t: number) => {
    if (!pin) return;
    const vw = window.innerWidth;
    const widths = COL_W.map((f) => f * vw);
    const lefts = widths.map((_, i) => 40 + widths.slice(0, i).reduce((a, b) => a + b, 0));
    const last = widths.length - 1;
    const smax = Math.max(0, lefts[last] + widths[last] - vw);
    const s = smax * Math.min(1, Math.max(0, (t - 0.06) / 0.88));
    cols.current.forEach((el, i) => {
      if (!el) return;
      el.style.width = `${widths[i] + 1}px`;
      el.style.transform = `translate3d(${Math.max(i * STAGGER, lefts[i] - s)}px,0,0)`;
    });
  };
  useMotionValueEvent(p, "change", layout);
  useEffect(() => {
    if (!pin) {
      cols.current.forEach((el) => el && ((el.style.transform = ""), (el.style.width = "")));
      return;
    }
    layout(p.get());
    const on = () => layout(p.get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  const set = (i: number) => (el: HTMLDivElement | null) => { cols.current[i] = el; };
  const list = services.slice(0, 4);
  const stats: [string, string][] = [
    [String(gym.reviews), "member reviews on Google Maps"],
    ["100%", "of the floor air-conditioned"],
    [taka(plans[0].offer), "a month for membership"],
    ["16 h", `open a day, ${gym.hours.days}`],
    ["1st floor", `GM Plaza, ${gym.area}`],
  ];

  return (
    <section ref={ref} id="visit" aria-label="Visit MaxFit Gym" className={`panel relative -mt-11 bg-white text-[var(--on-paper)] max-md:-mt-6 ${pin ? "h-[400svh]" : ""}`}>
      <div className={pin ? "sticky top-0 h-svh overflow-hidden border-y border-black/10" : "flex flex-col gap-16 px-5 py-20"}>
        <Column title="Programs" n={1} innerRef={set(0)} z={1}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">The four most asked-about ways to train at MaxFit.</p>
          <div className="flex flex-col gap-3">
            {list.map((s, i) => (
              <a key={s.title} href="#programs" className="group flex items-center gap-4 rounded-[22px] bg-[#f1f1f1] p-3 pr-5 transition-colors hover:bg-[#e9e9e9]">
                <span className={`relative size-[92px] shrink-0 overflow-hidden rounded-[14px] ${i % 2 ? "bg-black" : "bg-[var(--accent)]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt="" className={`size-full object-cover transition-transform duration-700 group-hover:scale-110 ${i % 2 ? "opacity-80" : "mix-blend-multiply"}`} />
                </span>
                <span className="flex min-w-0 flex-col gap-2">
                  <span className="text-[clamp(18px,1.5vw,24px)] font-bold">{s.title}</span>
                  <span className="border-t border-black/10 pt-2 text-[13px] text-[var(--muted-paper)]">{s.points[0]}</span>
                </span>
              </a>
            ))}
          </div>
        </Column>

        <Column title="By the numbers" n={2} innerRef={set(1)} z={2}>
          <p className="max-w-[40em] text-[15px] leading-[1.6]">A big AC floor, an honest monthly price and members who keep coming back.</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col justify-between gap-6 rounded-[22px] bg-black p-6 text-white">
              <span className="text-[clamp(30px,2.6vw,42px)] leading-none font-bold text-[var(--accent)]">{gym.rating} / 5</span>
              <span className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-[14px] text-white/60">
                Google rating
                <a href={gym.maps} target="_blank" rel="noopener" className="rounded-full bg-[var(--accent)] px-4 py-2 text-[14px] font-bold text-black">Reviews</a>
              </span>
            </div>
            {stats.map(([n, l]) => (
              <div key={l} className="flex flex-col justify-between gap-6 rounded-[22px] bg-[#f1f1f1] p-6">
                <span className="text-[clamp(26px,2.4vw,40px)] leading-none font-bold">{n}</span>
                <span className="border-t border-black/10 pt-4 text-[14px] text-[var(--muted-paper)]">{l}</span>
              </div>
            ))}
          </div>
          <p className="text-[14px] leading-[1.6]">
            Rating from <a href={gym.maps} target="_blank" rel="noopener" className="underline underline-offset-2">Google Maps</a>, prices from the gym&apos;s posters.<br />* Call ahead to confirm the current offer.
          </p>
        </Column>

        <Column title="Book a visit" n={3} innerRef={set(2)} z={3}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">Want to see the floor first? Message the front desk and drop in at a time that suits you.</p>
          <div className="flex flex-1 flex-col gap-6 overflow-hidden rounded-[28px] bg-black p-7 text-white">
            <p className="display text-[clamp(26px,2.2vw,36px)]">Visit</p>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => <span key={i} className={`h-[2px] rounded-full ${i ? "bg-white/20" : "bg-white"}`} />)}
            </div>
            <p className="text-[15px] font-semibold">Send a message to continue</p>
            <a href={gym.whatsappHref} target="_blank" rel="noopener" className="pill pill-accent w-full"><Icon name="whatsapp" size={18} /> Message on WhatsApp</a>
            <Photo src="/gym/reception.jpg" className="mt-auto min-h-[180px] flex-1 rounded-[22px] bg-[#222]" />
          </div>
        </Column>

        <Column title="Find us" n={4} innerRef={set(3)} z={4}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">{gym.address}, {gym.area}.</p>
          <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[28px] bg-[#e9e9e9]">
            <iframe title="MaxFit Gym on Google Maps" src={gym.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 grayscale-[.85] contrast-[1.05]" />
          </div>
          <Photo src="/gym/corridor.jpg" className="aspect-[21/9] rounded-[22px] bg-black" />
          <div className="grid grid-cols-2 gap-2">
            <a href={gym.maps} target="_blank" rel="noopener" className="pill pill-dark"><Icon name="map" size={16} /> Directions</a>
            <a href={gym.phoneHref} className="pill pill-accent"><Icon name="phone" size={16} /> Call</a>
          </div>
        </Column>
      </div>
    </section>
  );
}

/* ---------- 9. results: members built at MaxFit ---------- */
export function Results() {
  const shots = [
    { src: "/gym/front-pose.jpg", t: "Front", pos: "50% 30%" },
    { src: "/gym/bicep-pose.jpg", t: "Bicep", pos: "50% 30%" },
    { src: "/gym/back-pose.jpg", t: "Back", pos: "50% 40%" },
    { src: "/gym/physique-front.jpg", t: "Abs", pos: "50% 40%" },
    { src: "/gym/physique-back.jpg", t: "Lats", pos: "50% 50%" },
  ];
  const open = useGallery();
  return (
    <Panel tone="paper" id="results" className="px-5 pt-16 pb-24 md:px-10 md:pt-20" label="Results">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-4">
          <Label tone="paper" icon="star">Built at MaxFit</Label>
          <h2 className="display text-[clamp(44px,7vw,120px)]"><SplitWords text="Results" /></h2>
        </div>
        <p className="max-w-[26em] text-[16px] text-[var(--muted-paper)]">Real members, trained on this floor. Commit to be fit, and this is where it takes you.</p>
      </div>
      <div className="mt-10 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] md:grid md:grid-cols-5 md:overflow-visible">
        {shots.map((p, i) => (
          <motion.button key={p.src} type="button" onClick={() => open(gallery.findIndex((g) => g.src === p.src) >= 0 ? gallery.findIndex((g) => g.src === p.src) : 0)}
            initial={{ opacity: 0, y: 60, rotate: i % 2 ? 3 : -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, delay: i * 0.08, ease: E }}
            className="group relative aspect-[3/4] w-[62vw] shrink-0 overflow-hidden rounded-[24px] bg-black text-left md:w-auto">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={`Member physique, ${p.t.toLowerCase()} pose`} style={{ objectPosition: p.pos }} className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <span className="display absolute bottom-4 left-4 rounded-full bg-[var(--accent)] px-4 py-2 text-[12px] text-black">{pad(i + 1)} · {p.t}</span>
          </motion.button>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[28px] bg-black p-6 text-white md:p-8">
        <p className="display text-[clamp(22px,2.4vw,36px)]">Your turn. Start this week.</p>
        <a href="#join" className="pill pill-accent"><Icon name="arrow" size={16} /> Join MaxFit</a>
      </div>
    </Panel>
  );
}

/* ---------- 10. FAQ ---------- */
export function Faq() {
  const items = [
    { q: "How much is a membership?", a: `Monthly membership is ${taka(1500)}, with an admission fee of ${taka(admission)} that is often waived during offers. Recent offers: 6 months for ${taka(6500)} and a year for ${taka(14000)}. Call ${gym.phone} to confirm the current offer.` },
    { q: "What are your opening hours?", a: `MaxFit is open from ${gym.hours.open} to ${gym.hours.close}, ${gym.hours.days}, and closed on ${gym.hours.closed}. Hours can change on holidays, so call ${gym.phone} if you are unsure.` },
    { q: "Is the whole gym air-conditioned?", a: "Yes. The entire floor is air-conditioned, and members on Google mention that the AC always works properly." },
    { q: "Where exactly is the gym?", a: `${gym.address}, ${gym.area}. Tap Directions in the Find us section to open Google Maps.` },
    { q: "When is it least busy?", a: "Members say evenings and nights are the busiest. Mornings and early afternoons are quieter if you prefer more space." },
    { q: "Is it for men only?", a: "Yes. MaxFit is a gents dedicated gym." },
    { q: "Do you have classes?", a: "Yes. Yoga and HIIT classes run alongside the open gym floor. Ask the front desk for the schedule." },
    { q: "I have never trained before. Is that okay?", a: "Yes. Friendly trainers are on the floor to show you the equipment, teach safe technique and build a routine that fits you." },
  ];
  return (
    <Panel tone="dark" id="faq" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-28" label="Questions">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col gap-8">
          <h2 className="display text-[clamp(90px,15vw,230px)] text-white"><SplitWords text="FAQ" /></h2>
          <div className="flex flex-col gap-5 rounded-[28px] bg-[var(--card)] p-6 lg:max-w-[420px]">
            <p className="text-[15px] font-bold">Still have a question?</p>
            <a href={gym.phoneHref} className="pill pill-accent"><Icon name="phone" size={16} /> Call the front desk</a>
          </div>
        </div>
        <div className="acc">
          {items.map((it) => (
            <details key={it.q} name="faq" className="border-b border-white/10">
              <summary className="flex items-center justify-between gap-6 py-5 text-[clamp(16px,1.5vw,21px)] font-extrabold uppercase transition-colors hover:text-[var(--accent)]">
                {it.q}
                <span className="plus grid size-8 shrink-0 place-items-center transition-transform duration-300"><Icon name="plus" size={18} /></span>
              </summary>
              <p className="max-w-[44em] pb-6 text-[16px] leading-[1.7] text-[var(--muted)]">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Panel>
  );
}

/* ---------- 11. footer ---------- */
export function Footer() {
  return (
    <footer className="panel relative -mt-11 bg-[var(--ink)] px-5 pt-12 pb-8 max-md:-mt-6 md:px-10">
      <motion.svg viewBox="0 0 1000 118" className="block h-auto w-full" aria-label="MaxFit Gym" role="img"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: E }}>
        <defs>
          <linearGradient id="wm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#efff8a" />
            <stop offset="1" stopColor="#c6ea00" />
          </linearGradient>
        </defs>
        <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#wm)" style={{ fontFamily: "var(--font-head)", fontSize: 132 }}>MAXFIT GYM</text>
      </motion.svg>
      <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap content-start items-start gap-2">
            {[...NAV, { href: "#join", label: "Join" }].map((l) => (
              <a key={l.href} href={l.href} className="rounded-full bg-[var(--card)] px-5 py-3 text-[14px] font-bold transition-colors hover:bg-[var(--accent)] hover:text-black">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <LogoMark className="h-14" />
            <div>
              <p className="display text-[16px]">{gym.name}</p>
              <p className="text-[14px] text-[var(--muted)]">{gym.nameBn} · {gym.address}, {gym.area}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-[28px] bg-[#141414] p-6">
          <p className="text-[15px] font-bold">Follow us and say hello</p>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "Facebook", h: gym.facebook, i: "facebook" as IconName },
              { l: "Google Maps", h: gym.maps, i: "map" as IconName },
              { l: "WhatsApp", h: gym.whatsappHref, i: "whatsapp" as IconName },
              { l: gym.phone, h: gym.phoneHref, i: "phone" as IconName },
            ].map((s) => (
              <a key={s.l} href={s.h} target={s.h.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex items-center gap-2 rounded-full bg-[var(--card)] px-5 py-2.5 text-[14px] font-semibold transition-colors hover:bg-[var(--card-2)]">
                <Icon name={s.i} size={16} className="text-[var(--accent)]" />{s.l}
              </a>
            ))}
          </div>
          <p className="text-[13px] text-[var(--muted)]">Open {gym.hours.open} – {gym.hours.close}, Sat–Thu · {gym.hours.closed} closed · Fully AC</p>
        </div>
      </div>
      <div className="mt-8 flex flex-col justify-between gap-2 text-[12px] text-[var(--faint)] md:flex-row">
        <span>© {new Date().getFullYear()} {gym.name}. All rights reserved.</span>
        <span>Uttor Badda, Dhaka 1212</span>
      </div>
    </footer>
  );
}
