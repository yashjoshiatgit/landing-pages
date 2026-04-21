import { useRef } from 'react'
import { LOGO_CLOUD } from '@/lib/constants'

type Logo = (typeof LOGO_CLOUD)[number]

interface TickerProps {
  logos: readonly Logo[]
}

export function Ticker({ logos }: TickerProps) {
  const trackRef = useRef<HTMLDivElement>(null)

  return (
    <div className="relative overflow-hidden group">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none
                       bg-gradient-to-r from-background to-transparent" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none
                       bg-gradient-to-l from-background to-transparent" />

      <div
        ref={trackRef}
        className="flex items-center w-max
                   animate-ticker
                   group-hover:[animation-play-state:paused]"
      >
        {logos.map((logo, i) => (
          <LogoItem key={`${logo.name}-${i}`} logo={logo} />
        ))}
      </div>
    </div>
  )
}

function LogoItem({ logo }: { logo: Logo }) {
  return (
    <div className="flex items-center gap-2 px-9 border-r border-border/40
                     whitespace-nowrap">
      <div
        className="w-[22px] h-[22px] rounded-[5px] flex items-center
                    justify-center flex-shrink-0"
        style={{ background: logo.bg }}
      >
        <span
          className="text-[11px] font-semibold"
          style={{ color: logo.fg }}
        >
          {logo.letter}
        </span>
      </div>
      <span className="text-[14px] font-medium text-muted-foreground
                        tracking-tight">
        {logo.name}
      </span>
    </div>
  )
}