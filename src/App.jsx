import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const PILLARS = [
  {
    id: 1,
    emoji: "🧠",
    name: "Education & Expertise",
    color: "#6fdf7f",
    desc: "Demonstrate your NASM credentials and deep knowledge. Build authority.",
    examples: ["Progressive overload explained", "Protein timing myths debunked", "Why most diets fail (and what actually works)", "CNS recovery: what no one tells you"],
  },
  {
    id: 2,
    emoji: "🔥",
    name: "Transformation & Proof",
    color: "#f9a825",
    desc: "Show results. Before/afters, client wins, your own journey.",
    examples: ["Client spotlight: 12-week recomp", "My first year as an online coach", "What 90 days of consistency looks like", "Real numbers: client fat loss breakdown"],
  },
  {
    id: 3,
    emoji: "⚡",
    name: "Actionable Value",
    color: "#38d9a9",
    desc: "Give away your best tips. The more value, the more trust.",
    examples: ["3 exercises for bigger shoulders (no barbell)", "This 10-min morning routine changed my clients' results", "How to structure a push day", "The only 5 exercises busy people need"],
  },
  {
    id: 4,
    emoji: "🤝",
    name: "Personality & Trust",
    color: "#e879f9",
    desc: "Let people know, like, and trust you. Show who you are.",
    examples: ["Day in my life as an online trainer", "Why I got my NASM CNC (not just CPT)", "Hot take: rest days are underrated", "What I wish I knew starting fitness"],
  },
];

const HOOKS = [
  { category: "Pain Point", hooks: [
    "Most people train 5x a week and wonder why they're not growing.",
    "You're eating 'healthy' and still not losing fat. Here's why.",
    "Tired all the time even though you're training hard? Read this.",
    "If your workouts aren't getting harder, you're wasting your time.",
  ]},
  { category: "Curiosity", hooks: [
    "Nobody talks about this but it's killing your gains.",
    "The thing holding back 90% of lifters has nothing to do with the gym.",
    "I tested this for 12 weeks. The results surprised me.",
    "Your trainer probably never told you this.",
  ]},
  { category: "Credibility", hooks: [
    "As a NASM-certified trainer and nutrition coach, here's what I see every day.",
    "I've coached hundreds of clients. The #1 mistake is always the same.",
    "After getting both my CPT and CNC, this changed how I program.",
    "Most certifications don't teach this. Mine did.",
  ]},
  { category: "Contrarian", hooks: [
    "Stop doing cardio first. Here's the order that actually works.",
    "More protein isn't always the answer.",
    "The 'eat less move more' advice is lazy. Let me explain.",
    "Consistency is overrated if your program is wrong.",
  ]},
  { category: "Direct Value", hooks: [
    "3 things to do before every workout for better results.",
    "Here's the exact macro split I use with my online clients.",
    "Save this: the only push/pull/legs breakdown you need.",
    "Do this one thing and your sleep will improve your lifts.",
  ]},
];

const IDEAS = [
  { pillar: "Education & Expertise", platform: "Both", format: "Talking Head", idea: "Progressive overload: what it is and why you're probably not doing it" },
  { pillar: "Education & Expertise", platform: "Instagram", format: "Carousel", idea: "5 myths about protein intake (debunked with science)" },
  { pillar: "Education & Expertise", platform: "Both", format: "Talking Head", idea: "The difference between cutting, bulking, and recomping" },
  { pillar: "Education & Expertise", platform: "TikTok", format: "Text on Screen", idea: "What NASM actually teaches about fat loss that most people ignore" },
  { pillar: "Education & Expertise", platform: "Both", format: "Talking Head", idea: "Why your metabolism isn't broken — you're just miscounting calories" },
  { pillar: "Education & Expertise", platform: "Instagram", format: "Carousel", idea: "How to read a nutrition label like a coach" },
  { pillar: "Education & Expertise", platform: "Both", format: "Talking Head", idea: "CNS fatigue: the hidden reason you feel flat in the gym" },
  { pillar: "Education & Expertise", platform: "Both", format: "Talking Head", idea: "RIR (reps in reserve) explained — train smarter not harder" },
  { pillar: "Transformation & Proof", platform: "Both", format: "Before/After", idea: "Client spotlight: 12-week body recomposition" },
  { pillar: "Transformation & Proof", platform: "Instagram", format: "Carousel", idea: "What my client's first 30 days looked like (with numbers)" },
  { pillar: "Transformation & Proof", platform: "TikTok", format: "Talking Head", idea: "My journey: why I got both NASM CPT and CNC" },
  { pillar: "Transformation & Proof", platform: "Both", format: "Talking Head", idea: "The mindset shift that changed my client's results" },
  { pillar: "Transformation & Proof", platform: "Instagram", format: "Carousel", idea: "Real macros, real results: client case study breakdown" },
  { pillar: "Transformation & Proof", platform: "Both", format: "Talking Head", idea: "What 90 days of online coaching actually looks like" },
  { pillar: "Actionable Value", platform: "Both", format: "Demo", idea: "3 shoulder exercises for size (no barbell needed)" },
  { pillar: "Actionable Value", platform: "Both", format: "Text on Screen", idea: "The only 5 exercises busy professionals actually need" },
  { pillar: "Actionable Value", platform: "Instagram", format: "Carousel", idea: "How to structure a full push/pull/legs week" },
  { pillar: "Actionable Value", platform: "Both", format: "Talking Head", idea: "10-minute morning routine my clients swear by" },
  { pillar: "Actionable Value", platform: "Both", format: "Demo", idea: "How to warm up properly (most people skip this)" },
  { pillar: "Actionable Value", platform: "Instagram", format: "Carousel", idea: "Simple meal prep guide for fat loss (under 2 hours)" },
  { pillar: "Actionable Value", platform: "TikTok", format: "Text on Screen", idea: "Quick macro cheat sheet for busy people" },
  { pillar: "Actionable Value", platform: "Both", format: "Talking Head", idea: "How to train when you only have 30 minutes" },
  { pillar: "Actionable Value", platform: "Both", format: "Demo", idea: "Leg day for people who hate leg day" },
  { pillar: "Actionable Value", platform: "Instagram", format: "Carousel", idea: "The ideal plate breakdown for muscle building" },
  { pillar: "Personality & Trust", platform: "Both", format: "Talking Head", idea: "Day in my life as an online fitness coach" },
  { pillar: "Personality & Trust", platform: "TikTok", format: "Talking Head", idea: "Hot take: rest days are more important than your workout days" },
  { pillar: "Personality & Trust", platform: "Both", format: "Talking Head", idea: "Why I got my nutrition certification on top of my CPT" },
  { pillar: "Personality & Trust", platform: "Instagram", format: "Carousel", idea: "3 things I wish I knew when I started training" },
  { pillar: "Personality & Trust", platform: "Both", format: "Talking Head", idea: "What online coaching actually looks like (behind the scenes)" },
  { pillar: "Personality & Trust", platform: "TikTok", format: "Talking Head", idea: "Responding to your most common DM questions" },
  { pillar: "Personality & Trust", platform: "Both", format: "Talking Head", idea: "My honest thoughts on fad diets" },
];

const CALENDAR = [
  { day: 1, action: "FILM", content: "Hook bank batch (5 hooks to camera)", pillar: "Mixed", platform: "Both" },
  { day: 2, action: "EDIT", content: "Edit Day 1 batch", pillar: "-", platform: "-" },
  { day: 3, action: "POST", content: "Progressive overload explained", pillar: "Education", platform: "Both" },
  { day: 4, action: "POST", content: "3 shoulder exercises (no barbell)", pillar: "Actionable", platform: "Both" },
  { day: 5, action: "FILM", content: "Client spotlight + transformation story", pillar: "Proof", platform: "Both" },
  { day: 6, action: "POST", content: "Hot take: rest days > workout days", pillar: "Personality", platform: "TikTok" },
  { day: 7, action: "REST", content: "Review analytics from week 1", pillar: "-", platform: "-" },
  { day: 8, action: "POST", content: "Protein myths debunked (carousel)", pillar: "Education", platform: "Instagram" },
  { day: 9, action: "FILM", content: "Batch: 4 actionable value reels", pillar: "Actionable", platform: "Both" },
  { day: 10, action: "EDIT", content: "Edit Day 9 batch", pillar: "-", platform: "-" },
  { day: 11, action: "POST", content: "Client 12-week recomp spotlight", pillar: "Proof", platform: "Both" },
  { day: 12, action: "POST", content: "Day in my life as online coach", pillar: "Personality", platform: "TikTok" },
  { day: 13, action: "POST", content: "Push/pull/legs breakdown (carousel)", pillar: "Actionable", platform: "Instagram" },
  { day: 14, action: "REST", content: "Plan week 3 content", pillar: "-", platform: "-" },
  { day: 15, action: "FILM", content: "Batch: 4 education reels", pillar: "Education", platform: "Both" },
  { day: 16, action: "EDIT", content: "Edit Day 15 batch", pillar: "-", platform: "-" },
  { day: 17, action: "POST", content: "CNS fatigue: why you feel flat", pillar: "Education", platform: "Both" },
  { day: 18, action: "POST", content: "Simple meal prep guide (carousel)", pillar: "Actionable", platform: "Instagram" },
  { day: 19, action: "POST", content: "Why I got my NASM CNC", pillar: "Personality", platform: "Both" },
  { day: 20, action: "FILM", content: "Batch: personality + proof reels", pillar: "Mixed", platform: "Both" },
  { day: 21, action: "REST", content: "Engage: reply to all comments this week", pillar: "-", platform: "-" },
  { day: 22, action: "POST", content: "RIR training method explained", pillar: "Education", platform: "Both" },
  { day: 23, action: "EDIT", content: "Edit Day 20 batch", pillar: "-", platform: "-" },
  { day: 24, action: "POST", content: "What 90 days of coaching looks like", pillar: "Proof", platform: "Both" },
  { day: 25, action: "POST", content: "10-min morning routine (demo)", pillar: "Actionable", platform: "Both" },
  { day: 26, action: "FILM", content: "Batch: final week content", pillar: "Mixed", platform: "Both" },
  { day: 27, action: "POST", content: "Hot take: more protein isn't always the answer", pillar: "Personality", platform: "TikTok" },
  { day: 28, action: "POST", content: "Macro cheat sheet for busy people", pillar: "Actionable", platform: "Instagram" },
  { day: 29, action: "EDIT", content: "Edit + schedule month 2 batch", pillar: "-", platform: "-" },
  { day: 30, action: "REVIEW", content: "Analytics review + plan month 2 strategy", pillar: "-", platform: "-" },
];

const ROADMAP = [
  {
    phase: "Month 1", title: "Foundation", color: "#6fdf7f",
    goals: ["Post 3–4x/week consistently", "Establish all 4 content pillars", "Set up link-in-bio with newsletter signup", "Hit 100 followers on each platform"],
    kpis: ["Follower growth rate", "Average reach per post", "Profile visits"],
  },
  {
    phase: "Month 2", title: "Momentum", color: "#38d9a9",
    goals: ["Test hooks — double down on what's working", "Start DM conversations with engaged followers", "Share first client result", "Reach 250 followers"],
    kpis: ["Saves & shares (signal of value)", "DM conversations started", "Email signups"],
  },
  {
    phase: "Month 3", title: "Conversion", color: "#f9a825",
    goals: ["Launch first consultation call offer", "Post 1 CTA per week for discovery calls", "First paying online client", "Reach 500 followers"],
    kpis: ["Consultation calls booked", "Close rate", "Revenue"],
  },
];

const CALL_SCRIPT = [
  {
    phase: "1. OPENING", time: "0–2 min", color: "#6fdf7f",
    lines: [
      "Hey [Name], great to connect — really appreciate you taking the time.",
      "Before we dive in, just to set expectations: this is a no-pressure call. I want to understand where you're at and see if I can actually help.",
      "Cool if I ask you a few questions first?",
    ],
  },
  {
    phase: "2. DISCOVERY", time: "2–10 min", color: "#38d9a9",
    lines: [
      "So tell me — what's going on with your training/nutrition right now?",
      "How long have you been dealing with [their problem]?",
      "What have you already tried? What worked, what didn't?",
      "What would hitting your goal actually mean for you — like in day-to-day life?",
      "On a scale of 1–10, how important is this to you right now?",
    ],
  },
  {
    phase: "3. TRANSITION", time: "10–12 min", color: "#f9a825",
    lines: [
      "Okay, I appreciate you sharing that. Based on what you've told me, here's what I'm seeing...",
      "The reason [X] hasn't worked is usually because [root cause].",
      "What you actually need is [solution framework] — and that's exactly what I build for my clients.",
    ],
  },
  {
    phase: "4. PITCH", time: "12–18 min", color: "#e879f9",
    lines: [
      "So here's how I work with clients...",
      "You get a fully custom training program built around your schedule and goals.",
      "A personalized nutrition plan — not just macros, but a strategy you can actually stick to.",
      "Weekly check-ins, form reviews, and direct access to me via [platform].",
      "Everything is built on my NASM CPT and CNC certifications — so it's not just bro science.",
    ],
  },
  {
    phase: "5. CLOSE", time: "18–25 min", color: "#fb923c",
    lines: [
      "So based on everything you've shared — do you feel like this is what you need?",
      "Investment is [price] per month. Most clients see [result] within the first 4–6 weeks.",
      "I only take on [X] clients at a time so I can give everyone real attention.",
      "If you're ready, I can send over the onboarding doc today and we can get started this week.",
      "Any questions before we move forward?",
    ],
  },
];

const BLOG_STEPS = [
  { id: 1, label: "CORE IDEA", icon: "💡", question: "What's the ONE thing this post teaches?", placeholder: "e.g. Most people overtrain and wonder why they're not growing", tip: "If you can't say it in 1 sentence, it's not ready yet.", field: "coreIdea" },
  { id: 2, label: "HOOK", icon: "🎣", question: "Rewrite the title as a pattern interrupt", placeholder: "e.g. You're training 5x a week and STILL not seeing results. Here's why.", tip: "First 1–3 seconds. Make them stop scrolling.", field: "hook", hookFormulas: ["Most people get [X] wrong…", "You're doing [X] and wondering why [Y]…", "Nobody talks about [X] but it's ruining your [Y]", "The truth about [X] that coaches don't tell you", "Stop doing [X] if you want [Y]"] },
  { id: 3, label: "BODY (3–5 POINTS)", icon: "📋", question: "Pull 3–5 punchy lines from the post body", placeholder: "Point 1: e.g. Your CNS needs 48hrs to recover\nPoint 2: e.g. More sets ≠ more muscle\nPoint 3: e.g. Sleep is your real training session", tip: "Each point = 1 sentence. Spoken out loud, not written.", field: "bodyPoints" },
  { id: 4, label: "CTA", icon: "📣", question: "End with a question or follow hook", placeholder: "e.g. Drop a 🔥 if this hit different. Follow for more weekly training tips.", tip: "Ask a question OR tell them what to do. Not both.", field: "cta", ctaFormulas: ["Follow for more [niche] tips every week", "Comment [X] if you needed to hear this", "Save this so you don't forget", "Which one surprised you most? Drop it below", "Tag someone who needs to see this"] },
  { id: 5, label: "FORMAT", icon: "🎬", question: "Choose your video format", field: "format", formats: [{ label: "Talking Head", desc: "Tips, opinions, stories", icon: "🎤" }, { label: "Text on Screen", desc: "Lists and how-tos", icon: "📝" }, { label: "Demo / B-Roll", desc: "Exercise form or routines", icon: "🏋️" }, { label: "Voiceover", desc: "Education or transformations", icon: "🎙️" }] },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

const actionColor = (a) => ({ FILM: "#6fdf7f", EDIT: "#38d9a9", POST: "#f9a825", REST: "#555", REVIEW: "#e879f9" }[a] || "#555");
const pillarColor = (p) => ({ "Education": "#6fdf7f", "Actionable": "#38d9a9", "Proof": "#f9a825", "Personality": "#e879f9", "Mixed": "#fb923c" }[p] || "#555");

function Tag({ label, color }) {
  return (
    <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.12em", padding: "2px 8px", borderRadius: 20, background: color + "22", color, border: `1px solid ${color}44` }}>
      {label}
    </span>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 10, padding: "20px 18px", ...style }}>
      {children}
    </div>
  );
}

function SectionHeader({ title, sub }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ fontSize: 11, color: "#6fdf7f", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 4 }}>{sub}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: "#f0ede6" }}>{title}</div>
    </div>
  );
}

// ─── TAB: PILLARS ─────────────────────────────────────────────────────────────
function PillarsTab() {
  return (
    <div>
      <SectionHeader title="Content Pillars" sub="STRATEGY" />
      <div style={{ display: "grid", gap: 14 }}>
        {PILLARS.map(p => (
          <Card key={p.id}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 20 }}>{p.emoji}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: p.color }}>{p.name}</span>
            </div>
            <p style={{ fontSize: 12, color: "#888", marginBottom: 12, lineHeight: 1.6 }}>{p.desc}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {p.examples.map(e => (
                <span key={e} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 20, background: "#181818", border: "1px solid #2a2a2a", color: "#aaa" }}>{e}</span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── TAB: HOOKS ──────────────────────────────────────────────────────────────
function HooksTab() {
  const [copied, setCopied] = useState(null);
  const copy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  };
  return (
    <div>
      <SectionHeader title="Hook Bank" sub="CONTENT" />
      <div style={{ display: "grid", gap: 16 }}>
        {HOOKS.map(cat => (
          <Card key={cat.category}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", color: "#6fdf7f", marginBottom: 12 }}>{cat.category.toUpperCase()}</div>
            <div style={{ display: "grid", gap: 8 }}>
              {cat.hooks.map((hook, i) => {
                const id = `${cat.category}-${i}`;
                return (
                  <div key={i} onClick={() => copy(hook, id)} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, padding: "10px 12px", background: "#0d0d0d", borderRadius: 6, border: "1px solid #1e1e1e", cursor: "pointer", transition: "border-color 0.2s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "#2a2a2a"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "#1e1e1e"}
                  >
                    <span style={{ fontSize: 12, color: "#d0ccc4", lineHeight: 1.5 }}>{hook}</span>
                    <span style={{ fontSize: 10, color: copied === id ? "#6fdf7f" : "#444", flexShrink: 0, marginTop: 2 }}>{copied === id ? "✓" : "copy"}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── TAB: IDEAS ──────────────────────────────────────────────────────────────
function IdeasTab() {
  const [filter, setFilter] = useState("All");
  const pillars = ["All", "Education & Expertise", "Transformation & Proof", "Actionable Value", "Personality & Trust"];
  const filtered = filter === "All" ? IDEAS : IDEAS.filter(i => i.pillar === filter);
  const shortPillar = (p) => p.split(" ")[0];
  return (
    <div>
      <SectionHeader title="Content Idea Bank" sub="CONTENT" />
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
        {pillars.map(p => (
          <button key={p} onClick={() => setFilter(p)} style={{ fontSize: 10, padding: "5px 12px", borderRadius: 20, border: filter === p ? "1px solid #6fdf7f" : "1px solid #2a2a2a", background: filter === p ? "#1a2e1c" : "#111", color: filter === p ? "#6fdf7f" : "#666", cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.1em" }}>
            {p === "All" ? "ALL" : shortPillar(p).toUpperCase()}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {filtered.map((idea, i) => (
          <Card key={i} style={{ padding: "12px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
              <span style={{ fontSize: 13, color: "#d0ccc4", lineHeight: 1.5, flex: 1 }}>{idea.idea}</span>
              <div style={{ display: "flex", gap: 4, flexShrink: 0, flexWrap: "wrap", justifyContent: "flex-end" }}>
                <Tag label={idea.platform} color={idea.platform === "Both" ? "#38d9a9" : idea.platform === "Instagram" ? "#e879f9" : "#f9a825"} />
                <Tag label={idea.format} color="#888" />
              </div>
            </div>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 10, fontSize: 11, color: "#444" }}>{filtered.length} ideas</div>
    </div>
  );
}

// ─── TAB: CALENDAR ───────────────────────────────────────────────────────────
function CalendarTab() {
  const [view, setView] = useState("list");
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <SectionHeader title="30-Day Calendar" sub="SCHEDULE" />
        <div style={{ display: "flex", gap: 6 }}>
          {["list", "grid"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ fontSize: 10, padding: "5px 12px", borderRadius: 20, border: view === v ? "1px solid #6fdf7f" : "1px solid #2a2a2a", background: view === v ? "#1a2e1c" : "#111", color: view === v ? "#6fdf7f" : "#666", cursor: "pointer", fontFamily: "inherit" }}>
              {v.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      {view === "list" ? (
        <div style={{ display: "grid", gap: 8 }}>
          {CALENDAR.map(d => (
            <Card key={d.day} style={{ padding: "12px 16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 11, color: "#555", width: 36, flexShrink: 0 }}>DAY {d.day}</span>
                <Tag label={d.action} color={actionColor(d.action)} />
                <span style={{ fontSize: 12, color: "#c0bcb5", flex: 1, lineHeight: 1.4 }}>{d.content}</span>
                {d.platform !== "-" && <Tag label={d.platform} color={d.platform === "Both" ? "#38d9a9" : d.platform === "Instagram" ? "#e879f9" : "#f9a825"} />}
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 6 }}>
          {CALENDAR.map(d => (
            <div key={d.day} style={{ background: "#111", border: `1px solid ${actionColor(d.action)}33`, borderRadius: 8, padding: "10px 8px", minHeight: 80 }}>
              <div style={{ fontSize: 10, color: "#555", marginBottom: 4 }}>D{d.day}</div>
              <div style={{ fontSize: 9, fontWeight: 700, color: actionColor(d.action), marginBottom: 4, letterSpacing: "0.1em" }}>{d.action}</div>
              <div style={{ fontSize: 10, color: "#888", lineHeight: 1.4 }}>{d.content.slice(0, 40)}{d.content.length > 40 ? "…" : ""}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── TAB: ROADMAP ─────────────────────────────────────────────────────────────
function RoadmapTab() {
  return (
    <div>
      <SectionHeader title="90-Day Roadmap" sub="GROWTH" />
      <div style={{ display: "grid", gap: 16 }}>
        {ROADMAP.map((phase, i) => (
          <Card key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: phase.color + "22", border: `1px solid ${phase.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: phase.color }}>{i + 1}</div>
              <div>
                <div style={{ fontSize: 11, color: phase.color, letterSpacing: "0.15em", fontWeight: 700 }}>{phase.phase}</div>
                <div style={{ fontSize: 15, fontWeight: 700, color: "#f0ede6" }}>{phase.title}</div>
              </div>
            </div>
            <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.15em", marginBottom: 8 }}>GOALS</div>
            <div style={{ display: "grid", gap: 6, marginBottom: 14 }}>
              {phase.goals.map((g, j) => (
                <div key={j} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ color: phase.color, marginTop: 2, flexShrink: 0 }}>▸</span>
                  <span style={{ fontSize: 12, color: "#c0bcb5", lineHeight: 1.5 }}>{g}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.15em", marginBottom: 8 }}>TRACK</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {phase.kpis.map(k => <Tag key={k} label={k} color={phase.color} />)}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── TAB: CALL SCRIPT ─────────────────────────────────────────────────────────
function CallScriptTab() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <SectionHeader title="Consultation Call Script" sub="SALES" />
      <div style={{ display: "grid", gap: 10 }}>
        {CALL_SCRIPT.map((phase, i) => (
          <Card key={i} style={{ padding: 0, overflow: "hidden" }}>
            <button onClick={() => setOpen(open === i ? -1 : i)} style={{ width: "100%", background: "none", border: "none", padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: phase.color, flexShrink: 0 }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#f0ede6", fontFamily: "inherit" }}>{phase.phase}</span>
                <span style={{ fontSize: 11, color: "#555" }}>{phase.time}</span>
              </div>
              <span style={{ color: "#555", fontSize: 14 }}>{open === i ? "−" : "+"}</span>
            </button>
            {open === i && (
              <div style={{ padding: "0 18px 16px", borderTop: "1px solid #1e1e1e" }}>
                <div style={{ display: "grid", gap: 8, marginTop: 14 }}>
                  {phase.lines.map((line, j) => (
                    <div key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <span style={{ color: phase.color, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{j + 1}.</span>
                      <span style={{ fontSize: 13, color: "#d0ccc4", lineHeight: 1.6 }}>{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── TAB: BLOG TO REEL ────────────────────────────────────────────────────────
function BlogReelTab() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({});
  const [showScript, setShowScript] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState(null);
  const [selectedHook, setSelectedHook] = useState(null);
  const [selectedCta, setSelectedCta] = useState(null);

  const current = BLOG_STEPS[step];
  const canProceed = current.field === "format" ? !!selectedFormat : !!(data[current.field]?.trim());

  const handleChange = (val) => setData(d => ({ ...d, [current.field]: val }));
  const handleFormatSelect = (fmt) => { setSelectedFormat(fmt); setData(d => ({ ...d, format: fmt })); };
  const handleHookFormula = (f) => { setSelectedHook(f); setData(d => ({ ...d, hook: f })); };
  const handleCtaFormula = (f) => { setSelectedCta(f); setData(d => ({ ...d, cta: f })); };

  const scriptText = `🎬 REEL SCRIPT\n─────────────────\nHOOK:\n${data.hook || ""}\n\nBODY:\n${data.bodyPoints || ""}\n\nCTA:\n${data.cta || ""}\n\nFORMAT: ${data.format || ""}\nCORE IDEA: ${data.coreIdea || ""}`;

  const handleCopy = () => { navigator.clipboard.writeText(scriptText); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  if (showScript) return (
    <div>
      <SectionHeader title="Your Reel Script" sub="BLOG → REEL" />
      <Card style={{ marginBottom: 14 }}>
        {[{ label: "HOOK (0–3 sec)", value: data.hook, color: "#6fdf7f" }, { label: "BODY", value: data.bodyPoints, color: "#f0ede6" }, { label: "CTA", value: data.cta, color: "#38d9a9" }].map(b => (
          <div key={b.label} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 10, letterSpacing: "0.2em", color: "#555", marginBottom: 6 }}>{b.label}</div>
            <div style={{ fontSize: 13, color: b.color, lineHeight: 1.7, whiteSpace: "pre-wrap", padding: "10px 12px", background: "#0d0d0d", borderRadius: 6, border: "1px solid #1e1e1e" }}>{b.value || "—"}</div>
          </div>
        ))}
        <div style={{ display: "flex", gap: 10 }}>
          <div style={{ flex: 1, padding: "10px 12px", background: "#0d0d0d", borderRadius: 6, border: "1px solid #1e1e1e" }}>
            <div style={{ fontSize: 10, color: "#555", marginBottom: 3 }}>FORMAT</div>
            <div style={{ fontSize: 12, color: "#f0ede6" }}>{data.format}</div>
          </div>
          <div style={{ flex: 2, padding: "10px 12px", background: "#0d0d0d", borderRadius: 6, border: "1px solid #1e1e1e" }}>
            <div style={{ fontSize: 10, color: "#555", marginBottom: 3 }}>CORE IDEA</div>
            <div style={{ fontSize: 12, color: "#888" }}>{data.coreIdea}</div>
          </div>
        </div>
      </Card>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => { setShowScript(false); setStep(0); setData({}); setSelectedFormat(null); setSelectedHook(null); setSelectedCta(null); }} style={{ flex: 1, padding: "12px", background: "transparent", border: "1px solid #2a2a2a", borderRadius: 8, color: "#666", fontSize: 11, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.1em" }}>↺ NEW</button>
        <button onClick={handleCopy} style={{ flex: 2, padding: "12px", background: "linear-gradient(135deg, #6fdf7f, #38d9a9)", border: "none", borderRadius: 8, color: "#0a0a0a", fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", letterSpacing: "0.15em" }}>{copied ? "✓ COPIED" : "⎘ COPY SCRIPT"}</button>
      </div>
    </div>
  );

  return (
    <div>
      <SectionHeader title="Blog → Reel" sub="REPURPOSING TOOL" />
      <div style={{ height: 3, background: "#1e1e1e", borderRadius: 2, overflow: "hidden", marginBottom: 20 }}>
        <div style={{ height: "100%", width: `${(step / BLOG_STEPS.length) * 100}%`, background: "linear-gradient(90deg, #6fdf7f, #38d9a9)", transition: "width 0.4s ease" }} />
      </div>
      <div style={{ fontSize: 11, color: "#555", marginBottom: 20, letterSpacing: "0.1em" }}>STEP {step + 1} / {BLOG_STEPS.length}</div>
      <Card>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <span style={{ fontSize: 20 }}>{current.icon}</span>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", color: "#6fdf7f" }}>{current.label}</span>
        </div>
        <div style={{ fontSize: 16, fontWeight: 600, color: "#f0ede6", marginBottom: 18, lineHeight: 1.4 }}>{current.question}</div>

        {current.field === "format" ? (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {current.formats.map(fmt => (
              <button key={fmt.label} onClick={() => handleFormatSelect(fmt.label)} style={{ background: selectedFormat === fmt.label ? "#1a2e1c" : "#161616", border: selectedFormat === fmt.label ? "1px solid #6fdf7f" : "1px solid #2a2a2a", borderRadius: 8, padding: "12px 10px", cursor: "pointer", textAlign: "left", color: "#f0ede6" }}>
                <div style={{ fontSize: 18, marginBottom: 4 }}>{fmt.icon}</div>
                <div style={{ fontSize: 11, fontWeight: 700, color: selectedFormat === fmt.label ? "#6fdf7f" : "#f0ede6", marginBottom: 2 }}>{fmt.label}</div>
                <div style={{ fontSize: 10, color: "#666" }}>{fmt.desc}</div>
              </button>
            ))}
          </div>
        ) : (
          <>
            {current.hookFormulas && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 10, color: "#555", marginBottom: 6, letterSpacing: "0.15em" }}>STARTER FORMULAS</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {current.hookFormulas.map(f => (
                    <button key={f} onClick={() => handleHookFormula(f)} style={{ fontSize: 10, padding: "4px 10px", borderRadius: 20, border: selectedHook === f ? "1px solid #6fdf7f" : "1px solid #2a2a2a", background: selectedHook === f ? "#1a2e1c" : "#181818", color: selectedHook === f ? "#6fdf7f" : "#666", cursor: "pointer", fontFamily: "inherit" }}>{f}</button>
                  ))}
                </div>
              </div>
            )}
            {current.ctaFormulas && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 10, color: "#555", marginBottom: 6, letterSpacing: "0.15em" }}>STARTER FORMULAS</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {current.ctaFormulas.map(f => (
                    <button key={f} onClick={() => handleCtaFormula(f)} style={{ fontSize: 10, padding: "4px 10px", borderRadius: 20, border: selectedCta === f ? "1px solid #6fdf7f" : "1px solid #2a2a2a", background: selectedCta === f ? "#1a2e1c" : "#181818", color: selectedCta === f ? "#6fdf7f" : "#666", cursor: "pointer", fontFamily: "inherit" }}>{f}</button>
                  ))}
                </div>
              </div>
            )}
            <textarea value={data[current.field] || ""} onChange={e => handleChange(e.target.value)} placeholder={current.placeholder} rows={current.field === "bodyPoints" ? 5 : 3}
              style={{ width: "100%", background: "#0d0d0d", border: "1px solid #2a2a2a", borderRadius: 8, padding: "12px", color: "#f0ede6", fontSize: 13, fontFamily: "inherit", resize: "vertical", outline: "none", lineHeight: 1.6, boxSizing: "border-box" }}
              onFocus={e => e.target.style.borderColor = "#6fdf7f"} onBlur={e => e.target.style.borderColor = "#2a2a2a"} />
          </>
        )}
        {current.tip && <div style={{ marginTop: 12, padding: "8px 12px", background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: 6, fontSize: 11, color: "#666" }}>💬 {current.tip}</div>}
        <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
          {step > 0 && <button onClick={() => setStep(s => s - 1)} style={{ flex: 1, padding: "11px", background: "transparent", border: "1px solid #2a2a2a", borderRadius: 8, color: "#666", fontSize: 11, cursor: "pointer", fontFamily: "inherit" }}>← BACK</button>}
          <button onClick={() => { if (step < BLOG_STEPS.length - 1) setStep(s => s + 1); else setShowScript(true); }} disabled={!canProceed}
            style={{ flex: 2, padding: "11px", background: canProceed ? "linear-gradient(135deg, #6fdf7f, #38d9a9)" : "#1a1a1a", border: "none", borderRadius: 8, color: canProceed ? "#0a0a0a" : "#333", fontSize: 11, fontWeight: 700, cursor: canProceed ? "pointer" : "not-allowed", fontFamily: "inherit", letterSpacing: "0.12em" }}>
            {step < BLOG_STEPS.length - 1 ? "NEXT →" : "BUILD SCRIPT →"}
          </button>
        </div>
      </Card>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "pillars", label: "Pillars", icon: "🧱" },
  { id: "hooks", label: "Hooks", icon: "🪝" },
  { id: "ideas", label: "Ideas", icon: "💡" },
  { id: "calendar", label: "Calendar", icon: "📅" },
  { id: "roadmap", label: "Roadmap", icon: "🗺️" },
  { id: "callscript", label: "Call Script", icon: "📞" },
  { id: "blogreel", label: "Blog→Reel", icon: "🎬" },
];

export default function CoachingOS() {
  const [tab, setTab] = useState("pillars");

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#f0ede6", fontFamily: "'DM Mono', 'Courier New', monospace" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #1a1a1a", padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 10, color: "#6fdf7f", letterSpacing: "0.25em", fontWeight: 700 }}>ANTONIO</div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#f0ede6", letterSpacing: "0.05em" }}>COACHING OS</div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <Tag label="NASM CPT" color="#6fdf7f" />
          <Tag label="NASM CNC" color="#38d9a9" />
        </div>
      </div>

      {/* Nav */}
      <div style={{ borderBottom: "1px solid #1a1a1a", overflowX: "auto", display: "flex", padding: "0 8px" }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ padding: "12px 14px", background: "none", border: "none", borderBottom: tab === t.id ? "2px solid #6fdf7f" : "2px solid transparent", color: tab === t.id ? "#6fdf7f" : "#555", cursor: "pointer", fontFamily: "inherit", fontSize: 11, letterSpacing: "0.1em", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 5, transition: "color 0.2s" }}>
            <span>{t.icon}</span><span>{t.label.toUpperCase()}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "24px 20px", maxWidth: 680, margin: "0 auto" }}>
        {tab === "pillars" && <PillarsTab />}
        {tab === "hooks" && <HooksTab />}
        {tab === "ideas" && <IdeasTab />}
        {tab === "calendar" && <CalendarTab />}
        {tab === "roadmap" && <RoadmapTab />}
        {tab === "callscript" && <CallScriptTab />}
        {tab === "blogreel" && <BlogReelTab />}
      </div>
    </div>
  );
}
