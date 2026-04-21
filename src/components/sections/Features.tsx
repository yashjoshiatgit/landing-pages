import { cn } from '@/lib/utils'
import {
  FEATURES, SECURITY_CHECKS, PAYOUT_CURRENCIES
} from '@/lib/constants'
import {
  Shield, TrendingUp, Globe, CheckCircle2, Layers
} from 'lucide-react'

// Map feature id → Lucide icon
const ICON_MAP = {
  api:             <Layers size={18} className="text-blue-700" />,
  uptime:          <CheckCircle2 size={18} className="text-green-700" />,
  security:        <Shield size={18} className="text-amber-700" />,
  reconciliation:  <TrendingUp size={18} className="text-teal-700" />,
  payouts:         <Globe size={18} className="text-violet-700" />,
}

export function Features() {
  return (
    <section className="bg-muted/30 px-20 py-[72px]">
      <p className="text-[12px] font-medium tracking-[0.08em] uppercase
                     text-blue-700 mb-3.5">
        Features
      </p>
      <h2 className="font-serif text-[38px] leading-[1.1] tracking-[-1px]
                      font-normal text-foreground max-w-[480px] mb-14">
        Everything your payments<br />
        stack <em className="italic text-blue-600">needs</em>
      </h2>

      {/* Bento grid */}
      <div className="grid grid-cols-3 grid-rows-2 gap-3">
        <ApiCard />
        <UptimeCard />
        <SecurityCard />       {/* tall — row-span-2 */}
        <ReconciliationCard />
        <PayoutsCard />
      </div>
    </section>
  )
}

/* ── Shared card shell ── */
function Card({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn(
      'bg-background border border-border/40 rounded-2xl p-7 overflow-hidden relative',
      className
    )}>
      {children}
    </div>
  )
}

function IconBox({
  bg, children,
}: { bg: string; children: React.ReactNode }) {
  return (
    <div className={cn(
      'w-9 h-9 rounded-[9px] flex items-center justify-center mb-[18px]',
      bg
    )}>
      {children}
    </div>
  )
}

/* ── Individual cards ── */
function ApiCard() {
  return (
    <Card className="col-span-2">
      <IconBox bg="bg-blue-50">
        {ICON_MAP.api}
      </IconBox>
      <p className="text-[15px] font-medium tracking-tight mb-1.5">
        One API, all payment methods
      </p>
      <p className="text-[13px] text-muted-foreground leading-relaxed">
        Cards, bank transfers, wallets, BNPL — one integration covers
        every method your customers expect.
      </p>
      {/* Code snippet */}
      <div className="mt-5 bg-[#0f1117] rounded-[9px] px-[18px] py-4
                       font-mono text-[12px] leading-[1.7]">
        <span className="text-[#7C9FF5]">const</span>
        <span className="text-white"> payment = </span>
        <span className="text-[#7C9FF5]">await </span>
        <span className="text-[#85C1E9]">nexus.create</span>
        <span className="text-white">{'({'}</span><br />
        <span className="text-white">{'  '}amount: </span>
        <span className="text-[#98D4A3]">84_210_00</span>
        <span className="text-[#555]">, {'// in paise'}</span><br />
        <span className="text-white">{'  '}currency: </span>
        <span className="text-[#98D4A3]">'inr'</span>
        <span className="text-white">,</span><br />
        <span className="text-white">{'  '}method: </span>
        <span className="text-[#98D4A3]">'auto'</span>
        <span className="text-[#555]">, {'// smart routing'}</span><br />
        <span className="text-white">{'})'}</span><br />
        <span className="text-[#555]">
          {'// → { id: "pay_01J...", status: "captured" }'}
        </span>
      </div>
    </Card>
  )
}

function UptimeCard() {
  return (
    <Card className="flex flex-col items-center text-center">
      <IconBox bg="bg-green-50">
        {ICON_MAP.uptime}
      </IconBox>
      <p className="text-[15px] font-medium tracking-tight mb-1.5">
        99.99% uptime SLA
      </p>
      <p className="text-[13px] text-muted-foreground leading-relaxed">
        Redundant infra across 3 regions. Failover in under 200ms.
      </p>
      {/* Pulse rings */}
      <div className="relative flex items-center justify-center mt-5
                       w-14 h-14">
        <div className="absolute inset-0 rounded-full border border-border/40" />
        <div className="absolute inset-[-12px] rounded-full border border-border/30" />
        <div className="absolute inset-[-24px] rounded-full border border-border/20" />
        <div className="w-4 h-4 rounded-full bg-green-600" />
      </div>
    </Card>
  )
}

function SecurityCard() {
  return (
    <Card className="row-span-2">
      <IconBox bg="bg-amber-50">
        {ICON_MAP.security}
      </IconBox>
      <p className="text-[15px] font-medium tracking-tight mb-1.5">
        Bank-grade security
      </p>
      <p className="text-[13px] text-muted-foreground leading-relaxed mb-5">
        PCI-DSS Level 1 certified. Every transaction encrypted
        end-to-end. Fraud signals updated in real time.
      </p>
      <div className="divide-y divide-border/40">
        {SECURITY_CHECKS.map((check) => (
          <div key={check.label}
            className="flex items-center justify-between py-[7px]">
            <div className="flex items-center gap-2">
              <span className={cn(
                'w-[7px] h-[7px] rounded-full inline-block',
                check.color === 'green' ? 'bg-green-600' : 'bg-blue-500'
              )} />
              <span className="text-[12.5px] text-muted-foreground">
                {check.label}
              </span>
            </div>
            <span className={cn(
              'text-[12.5px] font-medium',
              check.color === 'green' ? 'text-green-700' : 'text-blue-700'
            )}>
              {check.status}
            </span>
          </div>
        ))}
      </div>
    </Card>
  )
}

function ReconciliationCard() {
  return (
    <Card>
      <IconBox bg="bg-teal-50">
        {ICON_MAP.reconciliation}
      </IconBox>
      <p className="text-[15px] font-medium tracking-tight mb-1.5">
        Real-time reconciliation
      </p>
      <p className="text-[13px] text-muted-foreground leading-relaxed">
        Every transaction matched automatically. No more end-of-month
        spreadsheet hell.
      </p>
    </Card>
  )
}

function PayoutsCard() {
  return (
    <Card>
      <IconBox bg="bg-violet-50">
        {ICON_MAP.payouts}
      </IconBox>
      <p className="text-[15px] font-medium tracking-tight mb-1.5">
        Global payouts
      </p>
      <p className="text-[13px] text-muted-foreground leading-relaxed mb-[18px]">
        Pay vendors and contractors in 180+ countries in local currency.
      </p>
      <div className="flex flex-wrap gap-1.5">
        {PAYOUT_CURRENCIES.map((c) => (
          <span key={c.code}
            className={cn(
              'text-[11.5px] font-medium px-2.5 py-1 rounded-full',
              c.bg, c.text
            )}>
            {c.flag} {c.code}
          </span>
        ))}
        <span className="text-[11.5px] font-medium px-2.5 py-1 rounded-full
                          bg-muted text-muted-foreground">
          +175
        </span>
      </div>
    </Card>
  )
}