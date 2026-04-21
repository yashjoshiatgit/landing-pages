import { LOGO_CLOUD, STATS } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { Ticker } from './Ticker'

export function LogoCloud() {
  // Duplicate for seamless infinite scroll
  const logos = [...LOGO_CLOUD, ...LOGO_CLOUD]

  return (
    <section className="border-t border-b border-border/40 bg-background">
      {/* Label */}
      <p className="text-center text-[12px] font-medium tracking-[0.08em]
                     uppercase text-muted-foreground/60 pt-9 pb-7">
        Trusted by teams at
      </p>

      {/* Ticker */}
      <Ticker logos={logos} />

      {/* Stats row */}
      <div className="grid grid-cols-4 border-t border-border/40 mt-9">
        {STATS.map((s, i) => (
          <div
            key={s.desc}
            className={cn(
              'px-8 py-7 text-center',
              i < STATS.length - 1 && 'border-r border-border/40'
            )}
          >
            <p className="text-[30px] font-medium tracking-[-1px] leading-none
                           text-foreground mb-1.5">
              {s.number}
              <span className="text-[18px] font-normal text-muted-foreground">
                {s.suffix}
              </span>
            </p>
            <p className="text-[12.5px] text-muted-foreground leading-snug">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}