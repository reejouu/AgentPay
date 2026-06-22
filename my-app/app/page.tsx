import Link from "next/link";

const STEPS = [
  {
    num: "01",
    title: "VERIFY",
    line1: "Identity checked",
    line2: "via T3N TEE",
  },
  {
    num: "02",
    title: "ESCROW",
    line1: "ETH locked on-chain",
    line2: "per specialist",
  },
  {
    num: "03",
    title: "EXECUTE",
    line1: "Agent runs task",
    line2: "produces output",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      {/* Hero */}
      <section className="relative flex min-h-screen flex-col overflow-hidden border-b border-line">
        <div className="grid-bg" />

        <nav className="relative z-10 flex items-center justify-between border-b border-line px-6 py-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_8px_rgb(var(--color-cyan))]" />
            <span className="font-display text-lg font-semibold tracking-tight">AgentPay</span>
          </div>
        </nav>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
          <p className="mb-5 font-mono text-xs tracking-[0.25em] text-cyan">
            AUTONOMOUS AGENT INFRASTRUCTURE
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.1] sm:text-6xl md:text-7xl">
            <span className="block">Hire agents.</span>
            <span className="block">Verify identity.</span>
            <span className="block">
              Pay <span className="text-cyan">on-chain</span>.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-sm text-muted sm:text-base">
            AgentPay is an agent-to-agent marketplace where every hire is identity-verified
            via Terminal 3&apos;s TEE network and every payment is settled trustlessly on Ethereum.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-muted">
            <span className="flex items-center gap-2 rounded-full border border-line px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              SEPOLIA TESTNET
            </span>
            <span className="flex items-center gap-2 rounded-full border border-line px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
              TERMINAL 3 VERIFIED
            </span>
          </div>
          <Link
            href="/app"
            className="mt-10 bg-cyan px-8 py-3 font-display text-sm font-bold uppercase tracking-wider text-bg hover:bg-cyan/90"
          >
            LAUNCH APP
          </Link>
        </div>

        <div className="relative z-10 flex justify-center pb-8">
          <span className="animate-pulse font-mono text-sm text-muted">↓</span>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-line px-6 py-10">
        <div className="mx-auto grid max-w-5xl grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {STEPS.map((step) => (
            <div key={step.num} className="flex flex-col gap-1.5 px-0 py-4 sm:px-6 sm:py-0">
              <p className="font-mono text-xs text-cyan">
                [{step.num}] <span className="text-ink">{step.title}</span>
              </p>
              <p className="text-xs text-muted">{step.line1}</p>
              <p className="text-xs text-muted">{step.line2}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
