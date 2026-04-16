const APP_URL = "https://app.seedpeep.com";

// ─── icons ────────────────────────────────────────────────────────────────────

function IconSearch() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
  );
}
function IconGift() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <polyline points="20 12 20 22 4 22 4 12" /><rect x="2" y="7" width="20" height="5" /><line x1="12" y1="22" x2="12" y2="7" /><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" /><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
    </svg>
  );
}
function IconBarChart() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}
function IconShopify() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M15.337 23.979l6.43-1.391s-2.316-15.643-2.332-15.751a.34.34 0 0 0-.332-.285c-.15 0-2.845-.055-2.845-.055s-1.892-1.826-2.1-2.032v19.514h1.179zm-3.357 0L4.36 22.117S2 8.193 2 8.098a.344.344 0 0 1 .282-.334l3.02-.545s2.21-5.978 2.403-6.49A.367.367 0 0 1 8.034.5c.139 0 .316.047.316.047s3.478 1.25 3.63 1.302v22.13zm-3.826-13.62l-.926 2.9s-.816-.437-1.803-.437c-1.455 0-1.528.913-1.528 1.143 0 1.255 3.264 1.737 3.264 4.682 0 2.318-1.47 3.808-3.455 3.808-2.378 0-3.59-1.481-3.59-1.481l.636-2.1s1.25 1.073 2.307 1.073c.69 0 .97-.544.97-.941 0-1.642-2.677-1.715-2.677-4.419 0-2.274 1.634-4.474 4.933-4.474 1.272 0 1.869.246 1.869.246z" />
    </svg>
  );
}
function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function IconZap() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
function IconArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// ─── page ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── Nav ────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-14 flex items-center justify-between">
          <span className="text-base font-bold tracking-tight text-gray-900">SeedPeep</span>
          <nav className="flex items-center gap-2">
            <a
              href={`${APP_URL}/login`}
              className="px-3.5 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Sign in
            </a>
            <a
              href={`${APP_URL}/signup`}
              className="px-3.5 py-1.5 rounded-lg bg-gray-900 text-sm font-semibold text-white hover:bg-gray-700 transition-colors"
            >
              Get started
            </a>
          </nav>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden bg-gray-950">
        {/* Grid pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.06) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        {/* Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(16,185,129,0.12) 0%, transparent 70%)" }}
        />

        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-400 mb-8">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Built for Shopify brands
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05] mb-6">
            Seed creators.<br />
            <span
              className="text-transparent bg-clip-text"
              style={{ backgroundImage: "linear-gradient(90deg, #10b981, #34d399)" }}
            >
              Watch your brand grow.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Discover high-engagement TikTok creators, send them a beautifully branded gift portal, and track every post — all connected to your Shopify store.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`${APP_URL}/signup`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-7 py-3.5 text-sm font-semibold text-white transition-colors shadow-lg shadow-emerald-900/30"
            >
              Start for free <IconArrowRight />
            </a>
            <a
              href={`${APP_URL}/login`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition-colors"
            >
              Sign in
            </a>
          </div>

          <p className="mt-5 text-xs text-gray-600">No credit card required · Shopify store required</p>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-widest text-emerald-600 uppercase mb-3">How it works</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              From discovery to viral in four steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Connect your store",
                desc: "Link your Shopify store in seconds. SeedPeep syncs your active products automatically.",
              },
              {
                step: "02",
                title: "Discover creators",
                desc: "Search TikTok by niche, filter by follower count and engagement rate. Find exactly who fits your brand.",
              },
              {
                step: "03",
                title: "Seed your product",
                desc: "Invite creators to a branded portal where they choose and claim their gift. No back-and-forth emails.",
              },
              {
                step: "04",
                title: "Track & optimise",
                desc: "Monitor story views, link clicks, and revenue attributed to each creator you seed.",
              },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative">
                <div className="text-4xl font-black text-gray-100 mb-4 tabular-nums">{step}</div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-gray-50">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-widest text-emerald-600 uppercase mb-3">Features</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Everything you need to run<br className="hidden sm:block" /> creator campaigns at scale
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: <IconSearch />,
                title: "TikTok creator discovery",
                desc: "Search across millions of TikTok accounts. Filter by follower count, engagement rate, and niche to find perfect-fit creators.",
              },
              {
                icon: <IconGift />,
                title: "Branded gift portals",
                desc: "Each creator gets a personalised link to a portal with your logo, colours, and welcome message. Pick a product, done.",
              },
              {
                icon: <IconShopify />,
                title: "Shopify integration",
                desc: "Your active products sync automatically. Gift orders flow directly into your existing Shopify fulfilment workflow.",
              },
              {
                icon: <IconUsers />,
                title: "Creator pipeline",
                desc: "Manage every creator relationship in one place — from shortlisted to seeded, shipped, and live.",
              },
              {
                icon: <IconBarChart />,
                title: "Performance tracking",
                desc: "Track story views, link clicks, and revenue attributed to each creator. Know your ROI instantly.",
              },
              {
                icon: <IconZap />,
                title: "Built for speed",
                desc: "Run a seeding campaign in minutes, not days. Invite creators, track claims, ship — without the spreadsheets.",
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="group rounded-2xl bg-white border border-gray-200 p-6 hover:border-gray-300 hover:shadow-md transition-all"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gray-100 text-gray-600 mb-4 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                  {icon}
                </div>
                <h3 className="text-sm font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why SeedPeep ───────────────────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-white">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest text-emerald-600 uppercase mb-4">Why SeedPeep</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mb-6">
                Creator seeding shouldn&rsquo;t live in a spreadsheet
              </h2>
              <p className="text-base text-gray-500 leading-relaxed mb-8">
                Most brands manage creator gifting through DMs, Google Sheets, and manual Shopify orders. It&rsquo;s slow, error-prone, and impossible to scale. SeedPeep automates the entire workflow so you can focus on finding the right creators — not chasing up addresses.
              </p>
              <ul className="space-y-3">
                {[
                  "Discover creators directly from TikTok data",
                  "Creators self-serve — no back-and-forth",
                  "Orders flow into Shopify automatically",
                  "Track results across every campaign",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex-shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-100 text-emerald-600">
                      <IconCheck />
                    </span>
                    <span className="text-sm text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-center">
              <div className="space-y-3 w-full max-w-sm">
                {[
                  { label: "Creators seeded this month", value: "24", trend: "+8 from last month" },
                  { label: "Story views generated", value: "182k", trend: "Across all campaigns" },
                  { label: "Revenue attributed", value: "$12,400", trend: "Via tracked links" },
                ].map(({ label, value, trend }) => (
                  <div key={label} className="rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                      <p className="text-xl font-bold text-gray-900">{value}</p>
                    </div>
                    <p className="text-xs text-emerald-600 font-medium text-right max-w-[100px]">{trend}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <section className="py-24 sm:py-32 bg-gray-950 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px]"
          style={{ background: "radial-gradient(ellipse, rgba(16,185,129,0.1) 0%, transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-2xl px-5 sm:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-5">
            Ready to start seeding?
          </h2>
          <p className="text-base text-gray-400 mb-10 leading-relaxed">
            Connect your Shopify store and run your first creator campaign in under 10 minutes.
          </p>
          <a
            href={`${APP_URL}/signup`}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-8 py-4 text-sm font-semibold text-white transition-colors shadow-lg shadow-emerald-900/30"
          >
            Get started for free <IconArrowRight />
          </a>
          <p className="mt-4 text-xs text-gray-600">No credit card required · Shopify store required</p>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="bg-gray-950 border-t border-white/5">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm font-bold text-gray-500">SeedPeep</span>
          <p className="text-xs text-gray-700">© {new Date().getFullYear()} SeedPeep. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href={`${APP_URL}/login`} className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Sign in</a>
            <a href={`${APP_URL}/signup`} className="text-xs text-gray-600 hover:text-gray-400 transition-colors">Sign up</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
