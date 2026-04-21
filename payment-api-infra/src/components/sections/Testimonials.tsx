import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TESTIMONIALS, TESTIMONIAL_METRICS } from '@/lib/constants'

export function Testimonials() {
  // Split into 3 columns — col value from constants drives placement
  const cols = [0, 1, 2].map((colIdx) => ({
    testimonials: TESTIMONIALS.filter((t) => t.col === colIdx),
    metric: TESTIMONIAL_METRICS.find((m) => m.col === colIdx)!,
  }))

  return (
    <section className="bg-muted/30 px-15 py-[72px]">
      <p className="text-[12px] font-medium tracking-[0.08em] uppercase
                     text-blue-700 mb-3.5">
        Testimonials
      </p>
      <h2 className="font-serif text-[38px] leading-[1.1] tracking-[-1px]
                      font-normal text-foreground mb-12">
        Teams that chose to{' '}
        <em className="italic text-blue-600">move faster</em>
      </h2>

      {/* Masonry-style 3-col grid */}
      <div className="grid grid-cols-3 gap-3 items-start">
        {cols.map((col, colIdx) => (
          <Column
            key={colIdx}
            colIdx={colIdx}
            testimonials={col.testimonials}
            metric={col.metric}
          />
        ))}
      </div>
    </section>
  )
}

/* ── Column wrapper — controls card order per column ── */
function Column({
  colIdx,
  testimonials,
  metric,
}: {
  colIdx: number
  testimonials: typeof TESTIMONIALS[number][]
  metric: typeof TESTIMONIAL_METRICS[number]
}) {
  return (
    <div className="flex flex-col gap-3">
      {colIdx === 0 && (
        <>
          <TestimonialCard t={testimonials[0]} />
          <MetricCard metric={metric} />
        </>
      )}
      {colIdx === 1 && (
        <>
          <MetricCard metric={metric} />
          {testimonials.map((t) => <TestimonialCard key={t.id} t={t} />)}
        </>
      )}
      {colIdx === 2 && (
        <>
          {testimonials.map((t) => <TestimonialCard key={t.id} t={t} />)}
          <MetricCard metric={metric} />
        </>
      )}
    </div>
  )
}

/* ── Testimonial card ── */
type T = typeof TESTIMONIALS[number]

function TestimonialCard({ t }: { t: T }) {
  // Bold the highlight phrase inside the quote
  const parts = t.quote.split(t.highlight)

  return (
    <div className="bg-background border border-border/40 rounded-2xl p-6">
      {/* Stars */}
      <div className="flex gap-0.5 mb-3.5">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star
            key={i}
            size={13}
            className="fill-amber-600 text-amber-600"
          />
        ))}
      </div>

      {/* Quote with bolded highlight */}
      <p className="text-[14px] leading-[1.65] text-muted-foreground mb-[18px]">
        {parts[0]}
        <strong className="font-medium text-foreground">{t.highlight}</strong>
        {parts[1]}
      </p>

      {/* Author */}
      <div className="flex items-center gap-2.5 pt-4 border-t border-border/40">
        <div className={cn(
          'w-[34px] h-[34px] rounded-full flex items-center justify-center',
          'text-[12px] font-medium flex-shrink-0',
          t.author.bg, t.author.text
        )}>
          {t.author.initials}
        </div>
        <div>
          <p className="text-[13px] font-medium text-foreground leading-tight">
            {t.author.name}
          </p>
          <p className="text-[11.5px] text-muted-foreground">
            {t.author.role}
          </p>
        </div>
      </div>
    </div>
  )
}

/* ── Metric card ── */
type M = typeof TESTIMONIAL_METRICS[number]

function MetricCard({ metric }: { metric: M }) {
  return (
    <div className="bg-background border border-border/40 rounded-2xl p-6
                     flex flex-col justify-between">
      <div>
        <p className="font-serif text-[44px] tracking-[-1.5px]
                       text-foreground leading-none">
          {metric.number}
        </p>
        <p className="text-[13px] text-muted-foreground mt-1.5 leading-snug">
          {metric.label}
        </p>
      </div>
      <p className="text-[11px] text-muted-foreground mt-3.5 pt-3.5
                     border-t border-border/40">
        {metric.source}
      </p>
    </div>
  )
}