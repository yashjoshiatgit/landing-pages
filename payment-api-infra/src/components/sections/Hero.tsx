import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { HeroDashboardCard } from './HeroDashboardCard'

export function Hero() {
  return (
    <section className="grid grid-cols-2 min-h-[520px]">
      {/* Left — copy */}
      <div className="flex flex-col justify-center px-15 py-16 pr-12 border-r border-border/40">
        <Badge
          variant="secondary"
          className="w-fit mb-7 rounded-full bg-blue-50 text-blue-800 border-0
                     text-[12px] font-medium px-3 py-1 gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 inline-block" />
          Now in public beta — 0% fees for 90 days
        </Badge>

        <h1 className="font-serif text-[46px] leading-[1.08] tracking-[-1px]
                        font-normal text-foreground mb-5">
          Move money<br />
          at the speed<br />
          of <em className="italic text-blue-600 not-italic">thought</em>
        </h1>

        <p className="text-[15px] leading-[1.65] text-muted-foreground
                       max-w-[380px] mb-9 font-normal">
          Nexus Pay gives your business a single API for payments, payouts,
          and reconciliation — across 180 countries, in real time.
        </p>

        <div className="flex items-center gap-3">
          <Button className="bg-[#1a1a2e] hover:bg-[#2d2d4e] text-white h-10 px-6">
            Start for free
          </Button>
          <Button variant="outline" className="h-10 px-5 text-muted-foreground">
            View the docs →
          </Button>
        </div>

        <TrustRow />
      </div>

      {/* Right — visual */}
      <div className="relative flex items-center justify-center bg-muted/30 px-12 py-10">
        {/* Subtle grid background */}
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage: `
            linear-gradient(rgba(0,0,0,0.06) 3px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.06) 3px, transparent 1px)
            `           ,  
            backgroundSize: '32px 32px',
          }}
        />
        {/* Floating pill */}
        <div className="absolute top-12 right-7 z-10 flex items-center gap-2
                         bg-background border border-border/40 rounded-xl px-3.5 py-2.5">
          <span className="w-2 h-2 rounded-full bg-green-600 inline-block" />
          <span className="text-[12px] text-muted-foreground">Last payout</span>
          <span className="text-[12px] font-medium">$18,400</span>
        </div>
        <HeroDashboardCard />
      </div>
    </section>
  )
}

function TrustRow() {
  const AVATARS = [
    { initials: 'AK', bg: 'bg-blue-600' },
    { initials: 'MR', bg: 'bg-teal-700' },
    { initials: 'JS', bg: 'bg-orange-700' },
    { initials: '+4', bg: 'bg-violet-700' },
  ]

  return (
    <div className="flex items-center gap-3 mt-10">
      <div className="flex">
        {AVATARS.map(({ initials, bg }, i) => (
          <div key={initials}
            className={`w-7 h-7 rounded-full border-2 border-background
                         flex items-center justify-center text-[10px] font-medium
                         text-white ${bg} ${i > 0 ? '-ml-2' : ''}`}>
            {initials}
          </div>
        ))}
      </div>
      <p className="text-[12.5px] text-muted-foreground leading-[1.4]">
        <span className="font-medium text-foreground">4,200+ teams</span> already
        processing<br />payments with Nexus
      </p>
    </div>
  )
}