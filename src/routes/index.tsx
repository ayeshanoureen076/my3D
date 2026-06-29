import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ChevronRight,
  Menu,
  Search,
  Sparkles,
  Inbox,
  Star,
  Send,
  FileText,
  Archive,
  Trash2,
  Reply,
  Forward,
  MoreHorizontal,
  Paperclip,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aura — Your email. Revitalized." },
      {
        name: "description",
        content:
          "Aura is the premier AI-native inbox platform. Organize, prioritize, and refine your messages into total clarity.",
      },
      { property: "og:title", content: "Aura — Your email. Revitalized." },
      {
        property: "og:description",
        content:
          "The premier AI-native inbox platform. Organize, prioritize, and refine your messages into total clarity.",
      },
    ],
  }),
  component: Landing,
});

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4";

const gradientStyle: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, #091020 0%, #0B2551 12.5%, #A4F4FD 32.5%, #00d2ff 50%, #0B2551 67.5%, #091020 87.5%, #091020 100%)",
  backgroundSize: "200% auto",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
  WebkitTextFillColor: "transparent",
  filter: "url(#c3-noise)",
};

function AppleLogo({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 384 512" fill="currentColor" aria-hidden>
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

function LogoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 256 256" fill="white" aria-hidden>
      <path d="M 0 128 C 70.692 128 128 185.308 128 256 L 64 256 C 64 220.654 35.346 192 0 192 Z M 256 192 C 220.654 192 192 220.654 192 256 L 128 256 C 128 185.308 185.308 128 256 128 Z M 128 0 C 128 70.692 70.692 128 0 128 L 0 64 C 35.346 64 64 35.346 64 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z" />
    </svg>
  );
}

function AppleButton({ label = "Download Aura", full = false }: { label?: string; full?: boolean }) {
  return (
    <button
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-medium text-sm px-5 py-3 transition-all hover:bg-white/90 active:scale-[0.98] ${full ? "w-full" : ""}`}
    >
      <AppleLogo />
      <span>{label}</span>
      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-[1px]" />
    </button>
  );
}

function SectionEyebrow({ label, tag }: { label: string; tag?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs uppercase tracking-widest text-white/40">{label}</span>
      {tag && (
        <span className="px-2 py-0.5 rounded-full border border-white/10 text-white/50 text-[10px] uppercase tracking-wider">
          {tag}
        </span>
      )}
    </div>
  );
}

function RootNoiseFilter() {
  return (
    <svg className="absolute w-0 h-0" aria-hidden>
      <filter id="c3-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.4 0" />
        <feComposite in2="SourceGraphic" operator="in" />
        <feBlend in="SourceGraphic" mode="multiply" />
      </filter>
    </svg>
  );
}

function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="max-w-6xl mx-auto px-6 pt-6 flex items-center justify-between relative z-20"
    >
      <LogoMark className="w-8 h-8" />
      <div className="hidden md:flex gap-8">
        {["Solutions", "Pricing", "Blog", "Documentation", "Careers"].map((l, i) => (
          <motion.a
            key={l}
            href="#"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
            className="text-white/70 text-sm font-medium hover:text-white transition-colors"
          >
            {l}
          </motion.a>
        ))}
      </div>
      <div className="hidden md:block">
        <AppleButton />
      </div>
      <button className="md:hidden w-10 h-10 rounded-full border border-white/10 bg-white/5 inline-flex items-center justify-center">
        <Menu className="w-4 h-4" />
      </button>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section className="pt-16 md:pt-28 pb-20 text-center flex flex-col items-center max-w-6xl mx-auto px-6 relative z-10">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-4xl md:text-7xl font-semibold tracking-tight leading-[0.9]"
      >
        <div>Your email.</div>
        <div className="animate-shiny" style={gradientStyle}>
          Revitalized
        </div>
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="mt-8 text-white/60 max-w-md text-base leading-[1.5]"
      >
        Aura is the premier inbox platform for the current era. It leverages powerful AI to organize,
        prioritize, and refine your messages into total clarity.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="mt-8 flex flex-col items-center gap-3"
      >
        <AppleButton />
        <span className="text-xs text-white/40">Download for Intel / Apple Silicon</span>
      </motion.div>
    </section>
  );
}

function MenuBar() {
  const items = ["File", "Edit", "View", "Go", "Window", "Help"];
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.9, duration: 0.5 }}
      className="h-10 bg-black/40 backdrop-blur-md border-t border-b border-white/10 relative z-10"
    >
      <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <AppleLogo className="w-3.5 h-3.5" />
          <span className="font-bold text-white">Aura</span>
          {items.map((it, i) => (
            <span
              key={it}
              className={`text-white/70 ${i > 2 ? "hidden sm:inline" : ""} ${i > 3 ? "hidden md:inline" : ""}`}
            >
              {it}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 text-white/60">
          <Search className="w-3.5 h-3.5" />
          <span>Wed May 6 1:09 PM</span>
        </div>
      </div>
    </motion.div>
  );
}

const messages = [
  { from: "Linear", subject: "Weekly product digest", preview: "Your team shipped 23 issues this week...", time: "9:41 AM", unread: true, active: true },
  { from: "Sophia Chen", subject: "Re: Q3 roadmap review", preview: "Thanks for sending the deck over. I had a few thoughts...", time: "8:12 AM", unread: true },
  { from: "Figma", subject: "Marcus commented on your file", preview: "Love the new direction on the landing hero.", time: "Yesterday" },
  { from: "Stripe", subject: "Payout of $12,480.00 sent", preview: "Your payout is on its way to your bank...", time: "Yesterday" },
  { from: "Vercel", subject: "Deployment ready for aura-web", preview: "Preview is live at aura-web-g3f.vercel.app", time: "Mon" },
  { from: "GitHub", subject: "[aura/core] PR #482 approved", preview: "david-lim approved your pull request.", time: "Mon" },
];

function InboxMockup() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ delay: 1.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0e1014]/90 backdrop-blur-2xl"
      >
        {/* Title bar */}
        <div className="h-9 border-b border-white/10 flex items-center px-4 relative">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full" style={{ background: "#ff5f57" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#febc2e" }} />
            <span className="w-3 h-3 rounded-full" style={{ background: "#28c840" }} />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 text-xs text-white/50">Aura — Inbox</div>
        </div>

        <div className="grid grid-cols-12 h-[520px]">
          {/* Sidebar */}
          <div className="col-span-3 border-r border-white/10 bg-black/30 p-4 overflow-y-auto">
            <button className="w-full rounded-lg bg-white text-black text-xs font-semibold px-3 py-2 flex items-center gap-2 justify-center">
              <Sparkles className="w-3.5 h-3.5" />
              Compose with Aura
            </button>
            <nav className="mt-5 space-y-1">
              {[
                { icon: Inbox, label: "Inbox", count: 12, active: true },
                { icon: Star, label: "Starred", count: 3 },
                { icon: Send, label: "Sent" },
                { icon: FileText, label: "Drafts", count: 2 },
                { icon: Archive, label: "Archive" },
                { icon: Trash2, label: "Trash" },
              ].map(({ icon: Icon, label, count, active }) => (
                <div
                  key={label}
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-xs ${
                    active ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="flex-1">{label}</span>
                  {count && <span className="text-[10px] text-white/40">{count}</span>}
                </div>
              ))}
            </nav>
            <div className="mt-6">
              <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Labels</div>
              <div className="space-y-1">
                {[
                  { label: "Work", color: "#00d2ff" },
                  { label: "Personal", color: "#A4F4FD" },
                  { label: "Travel", color: "#f59e0b" },
                  { label: "Finance", color: "#10b981" },
                ].map((l) => (
                  <div key={l.label} className="flex items-center gap-2 text-xs text-white/60 px-2 py-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: l.color }} />
                    {l.label}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Message list */}
          <div className="col-span-4 border-r border-white/10 flex flex-col">
            <div className="h-10 border-b border-white/10 flex items-center px-3 gap-2">
              <Search className="w-3.5 h-3.5 text-white/40" />
              <input
                placeholder="Search mail"
                className="bg-transparent text-xs text-white placeholder:text-white/40 outline-none flex-1"
              />
            </div>
            <div className="flex-1 overflow-y-auto">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 border-b border-white/5 cursor-pointer ${
                    m.active ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs ${m.unread ? "text-white font-semibold" : "text-white/70"}`}>
                      {m.from}
                    </span>
                    <span className="text-[10px] text-white/40">{m.time}</span>
                  </div>
                  <div className={`text-xs mt-0.5 ${m.unread ? "text-white" : "text-white/60"}`}>
                    {m.subject}
                  </div>
                  <div className="text-[11px] text-white/40 mt-0.5 truncate">{m.preview}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Reader */}
          <div className="col-span-5 flex flex-col">
            <div className="h-10 border-b border-white/10 px-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                {[Reply, Forward, Archive, Trash2].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-7 h-7 rounded-md hover:bg-white/5 inline-flex items-center justify-center"
                  >
                    <Icon className="w-3.5 h-3.5 text-white/70" />
                  </button>
                ))}
              </div>
              <button className="w-7 h-7 rounded-md hover:bg-white/5 inline-flex items-center justify-center">
                <MoreHorizontal className="w-3.5 h-3.5 text-white/70" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto">
              <h3 className="text-lg font-semibold">Weekly product digest</h3>
              <div className="mt-3 flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#00d2ff] to-[#0B2551] flex items-center justify-center text-xs font-semibold">
                  L
                </div>
                <div className="text-xs">
                  <div className="text-white">Linear</div>
                  <div className="text-white/50">to me · 9:41 AM</div>
                </div>
                <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-white/70">
                  Work
                </span>
              </div>

              <div className="mt-5 liquid-glass rounded-lg p-3">
                <div className="flex items-center gap-2 text-xs">
                  <Sparkles className="w-3.5 h-3.5" style={{ color: "#A4F4FD" }} />
                  <span className="font-semibold">Summary by Aura</span>
                </div>
                <p className="text-xs text-white/70 mt-2 leading-relaxed">
                  Your team closed 23 issues, merged 14 PRs, and shipped 2 features. Top contributor:
                  Marcus. No action needed.
                </p>
              </div>

              <div className="mt-5 space-y-3 text-xs text-white/80 leading-relaxed">
                <p>Hi team,</p>
                <p>
                  Here is your weekly digest of everything happening across your projects. This was a
                  strong week with significant progress on the Q3 roadmap.
                </p>
                <p>
                  Twenty-three issues were closed, fourteen pull requests were merged, and two
                  customer-facing features went out. The velocity trend continues to climb.
                </p>
                <p>Let me know if you would like a deeper breakdown by project or contributor.</p>
                <p className="text-white/50">— The Linear team</p>
              </div>

              <div className="mt-5 inline-flex items-center gap-2 text-xs px-3 py-1.5 rounded-md border border-white/10 bg-white/[0.03]">
                <Paperclip className="w-3.5 h-3.5 text-white/60" />
                digest-may-6.pdf
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function FeatureTriage() {
  const cards = [
    { label: "Priority", count: 4, color: "#ffffff", items: ["Sophia Chen — Q3 review", "David Lim — contract signoff"] },
    { label: "Follow-up", count: 7, color: "#e5e5e5", items: ["Marcus — design review", "Figma — comment thread"] },
    { label: "Updates", count: 18, color: "#a3a3a3", items: ["Vercel — deploy ready", "GitHub — PR #482 merged"] },
    { label: "Archived", count: 13, color: "#525252", items: ["Stripe payout · Newsletter · Receipts"] },
  ];
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 relative z-10">
      <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <SectionEyebrow label="Triage" tag="AI-native" />
          <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.02]">
            Clear your inbox
            <br />
            in a single pass.
          </h2>
          <p className="mt-6 text-white/60 text-base leading-[1.6] max-w-md">
            Aura reads every message, understands intent, and routes the noise away from the signal.
            Focus on what moves your day forward — the rest handles itself.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Auto-categorize", "Snooze for later", "Silent newsletters", "One-tap unsubscribe"].map(
              (c) => (
                <span
                  key={c}
                  className="text-xs text-white/70 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03]"
                >
                  {c}
                </span>
              ),
            )}
          </div>
        </motion.div>

        <div className="liquid-glass rounded-2xl p-5">
          <div className="text-xs uppercase tracking-widest text-white/40 mb-4">
            Today · 42 messages triaged
          </div>
          <div className="grid grid-cols-2 gap-3">
            {cards.map((c) => (
              <div key={c.label} className="liquid-glass rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ background: c.color }}
                    />
                    <span className="text-xs font-semibold">{c.label}</span>
                  </div>
                  <span className="text-[10px] text-white/40">{c.count}</span>
                </div>
                <ul className="mt-2 space-y-1">
                  {c.items.map((i) => (
                    <li key={i} className="text-[11px] text-white/60">
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoCloud() {
  const logos = ["Linear", "Vercel", "Figma", "Stripe", "Ramp", "Notion", "Loom", "Arc"];
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-20 relative z-10">
      <div className="text-xs uppercase tracking-widest text-white/40 text-center">
        Trusted by the world's most thoughtful teams
      </div>
      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6">
        {logos.map((l, i) => (
          <motion.div
            key={l}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="text-sm font-semibold tracking-tight text-white/50 hover:text-white text-center transition-colors"
          >
            {l}
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    {
      quote:
        "Aura gave our leadership team four hours of their week back. It reads like email from the future.",
      name: "Parker Wilf",
      role: "Group Product Manager",
      company: "MERCURY",
    },
    {
      quote:
        "The command palette alone has changed how I process messages. I can't imagine going back to a traditional client.",
      name: "Andrew von Rosenbach",
      role: "Senior Engineering Program Manager",
      company: "COHERE",
    },
    {
      quote:
        "Triage that actually understands context. Our team stopped dreading Monday morning inboxes.",
      name: "Mathies Christensen",
      role: "Engineering Manager",
      company: "LUNAR",
    },
  ];
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-28 border-t border-white/10 relative z-10">
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((t) => (
          <figure key={t.name} className="liquid-glass rounded-2xl p-6">
            <blockquote className="text-sm text-white/80 leading-[1.6]">"{t.quote}"</blockquote>
            <figcaption className="mt-6 pt-5 border-t border-white/10">
              <div className="text-sm font-semibold">{t.name}</div>
              <div className="text-xs text-white/50">{t.role}</div>
              <div className="text-xs text-white font-semibold tracking-wide mt-1">{t.company}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  const [yearly, setYearly] = useState(false);
  const plans = [
    {
      tier: "Free",
      price: "Free",
      priceYearly: "Free",
      desc: "For creators taking their first steps with Forma.",
      features: [
        "Up to 3 projects in the cloud",
        "Image export up to 1080p",
        "Basic editing tools",
        "Free templates and icons",
        "Access via web and mobile app",
      ],
    },
    {
      tier: "Standard",
      price: "$9,99/m",
      priceYearly: "$99,99/y",
      desc: "For freelancers and small teams who need more freedom and flexibility.",
      features: [
        "Up to 50 projects in the cloud",
        "Export up to 4K",
        "Advanced editing toolkit",
        "Team collaboration (up to 5 members)",
        "Access to premium template library",
      ],
    },
    {
      tier: "Pro",
      price: "$19,99/m",
      priceYearly: "$199,99/y",
      desc: "For studios, agencies, and professional creators working with brands.",
      features: [
        "Unlimited projects",
        "Export up to 8K + animations",
        "AI-powered content generation tools",
        "Unlimited team members",
        "Brand customization",
      ],
      pro: true,
    },
  ];

  return (
    <section className="c3-pricing-section relative z-10">
      <svg className="absolute w-0 h-0" aria-hidden>
        <filter id="c3-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0" />
          <feComposite in2="SourceGraphic" operator="in" />
          <feBlend in="SourceGraphic" mode="overlay" />
        </filter>
      </svg>

      <div className="c3-watermark-container">
        <div className="c3-watermark-main">
          <span className="c3-watermark-line-1">Your email.</span>
          <span className="c3-watermark-line-2">Revitalized</span>
        </div>
      </div>

      <div className="c3-grid">
        {plans.map((p) => (
          <div key={p.tier} className={`c3-card ${p.pro ? "c3-card-pro" : ""}`}>
            <div className="c3-tier-small">{p.tier}</div>
            <div className="c3-tier-large">{yearly ? p.priceYearly : p.price}</div>
            <div className="c3-desc">{p.desc}</div>
            <ul className="c3-list">
              {p.features.map((f) => (
                <li key={f}>
                  <span className="c3-check">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button className="c3-btn">Choose Plan</button>
          </div>
        ))}
      </div>

      <div className="c3-toggle-wrap">
        <span className="text-sm text-white/70">Yearly</span>
        <button
          className={`c3-toggle ${yearly ? "active" : ""}`}
          onClick={() => setYearly((y) => !y)}
          aria-label="Toggle yearly billing"
        >
          <span className="c3-toggle-knob" />
        </button>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20 md:py-32 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="liquid-glass relative overflow-hidden rounded-3xl px-8 py-16 md:py-24 text-center"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(600px circle at 50% 0%, rgba(255,255,255,0.15), transparent 70%)",
            opacity: 0.3,
          }}
        />
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.02] relative">
          Close the tabs.
          <br />
          Open your day.
        </h2>
        <p className="mt-6 text-white/60 max-w-md mx-auto text-sm leading-[1.6] relative">
          Join thousands of builders, founders, and operators who treat email like a tool — not an
          obligation.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3 flex-wrap relative">
          <AppleButton />
          <button className="group inline-flex items-center gap-2 rounded-full border border-white/15 text-white text-sm font-medium px-5 py-3 hover:bg-white/5 transition-colors">
            Talk to sales
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-[1px]" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}

function Landing() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0c0c0c] text-white">
      {/* Background video */}
      <video
        className="fixed inset-0 w-full h-full object-cover -z-10"
        autoPlay
        loop
        muted
        playsInline
        src={VIDEO_URL}
      />
      <div className="fixed inset-0 bg-[#0c0c0c]/60 -z-10" />

      {/* Vertical guide lines */}
      <div className="hidden md:block fixed top-0 bottom-0 left-1/2 -translate-x-[36rem] w-px bg-white/5 z-0" />
      <div className="hidden md:block fixed top-0 bottom-0 left-1/2 translate-x-[36rem] w-px bg-white/5 z-0" />

      <RootNoiseFilter />

      <Navbar />
      <Hero />
      <MenuBar />
      <InboxMockup />
      <FeatureTriage />
      <LogoCloud />
      <Testimonials />
      <Pricing />
      <FinalCTA />
    </div>
  );
}
