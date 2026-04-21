import { useState } from 'react'
import { Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { PRICING_TIERS, type BillingCycle } from '@/lib/constants'

export function Pricing() {
  const [billing, setBilling] = useState<BillingCycle>('monthly')
  const isAnnual = billing === 'annual'

  return (
    <section className="bg-background px-15 py-[72px]">
      <p className="text-[12px] font-medium tracking-[0.08em] uppercase
                     text-blue-700 mb-3.5">
        Pricing
      </p>
      <h2 className="font-serif text-[38px] leading-[1.1] tracking-[-1px]
                      font-normal text-foreground mb-2.5">
        Simple, <em className="italic text-blue-600">honest</em> pricing
      </h2>
      <p className="text-[14px] text-muted-foreground mb-9">
        Start free. Scale as you grow. No hidden fees, ever.
      </p>

      {/* Billing toggle */}
      <BillingToggle billing={billing} onChange={setBilling} />

      {/* Cards */}
      <div className="grid grid-cols-3 gap-3 items-start mt-11">
        {PRICING_TIERS.map((tier) => (
          <PricingCard
            key={tier.id}
            tier={tier}
            isAnnual={isAnnual}
          />
        ))}
      </div>

      <p className="mt-8 text-center text-[12.5px] text-muted-foreground">
        All plans include PCI-DSS L1 compliance, 256-bit encryption,
        and SOC 2 Type II certification. No setup fees.
      </p>
    </section>
  )
}

/* ── Billing Toggle ── */
function BillingToggle({
  billing,
  onChange,
}: {
  billing: BillingCycle
  onChange: (v: BillingCycle) => void
}) {
  const isAnnual = billing === 'annual'

  return (
    <div className="inline-flex items-center gap-3 bg-muted/50
                     border border-border/40 rounded-full px-4 py-1">
      <span
        className={cn(
          'text-[13px] cursor-pointer py-1 transition-colors',
          !isAnnual
            ? 'font-medium text-foreground'
            : 'text-muted-foreground'
        )}
        onClick={() => onChange('monthly')}
      >
        Monthly
      </span>

      {/* Toggle switch — controlled by React state, not CSS checkbox */}
      <button
        role="switch"
        aria-checked={isAnnual}
        onClick={() => onChange(isAnnual ? 'monthly' : 'annual')}
        className={cn(
          'relative w-9 h-5 rounded-full transition-colors duration-200',
          isAnnual ? 'bg-[#1a1a2e]' : 'bg-muted-foreground/30'
        )}
      >
        <span className={cn(
          'absolute top-[3px] left-[3px] w-[14px] h-[14px] bg-white',
          'rounded-full transition-transform duration-200',
          isAnnual && 'translate-x-4'
        )} />
      </button>

      <span
        className={cn(
          'text-[13px] cursor-pointer py-1 transition-colors',
          isAnnual
            ? 'font-medium text-foreground'
            : 'text-muted-foreground'
        )}
        onClick={() => onChange('annual')}
      >
        Annual
      </span>

      <span className="text-[11px] font-medium bg-green-50 text-green-800
                        px-2.5 py-0.5 rounded-full">
        Save 20%
      </span>
    </div>
  )
}

/* ── Single Pricing Card ── */
type Tier = (typeof PRICING_TIERS)[number]

function PricingCard({
  tier,
  isAnnual,
}: {
  tier: Tier
  isAnnual: boolean
}) {
  const price = isAnnual ? tier.annualPrice : tier.monthlyPrice
  const description =
    isAnnual && 'annualDescription' in tier && tier.annualDescription
      ? tier.annualDescription
      : tier.description

  return (
    <div className={cn(
      'relative bg-background border rounded-2xl p-7',
      tier.featured
        ? 'border-[2px] border-blue-600'
        : 'border-[0.5px] border-border/40'
    )}>
      {/* "Most popular" badge */}
      {'badge' in tier && tier.badge && (
        <div className="absolute -top-[13px] left-1/2 -translate-x-1/2
                          bg-blue-600 text-white text-[11px] font-medium
                          px-3.5 py-1 rounded-full whitespace-nowrap">
          {tier.badge}
        </div>
      )}

      {/* Tier name */}
      <p className="text-[13px] font-medium text-muted-foreground
                     tracking-wide mb-2.5">
        {tier.name}
      </p>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-1.5">
        {price === null ? (
          <span className="font-serif text-[28px] tracking-tight
                            text-foreground leading-none">
            Custom
          </span>
        ) : (
          <>
            <span className="font-serif text-[42px] tracking-[-1.5px]
                              text-foreground leading-none">
              ${price}
            </span>
            <span className="text-[13px] text-muted-foreground">/mo</span>
          </>
        )}
      </div>

      <p className="text-[12.5px] text-muted-foreground leading-snug
                     mb-5 min-h-[2.5rem]">
        {description}
      </p>

      <Button
        variant={tier.ctaVariant}
        className={cn(
          'w-full h-10 text-[13.5px]',
          tier.featured && 'bg-[#1a1a2e] hover:bg-[#2d2d4e] text-white border-0'
        )}
      >
        {tier.cta}
      </Button>

      <hr className="border-border/40 my-5" />

      {/* Feature list */}
      <ul className="flex flex-col gap-[9px]">
        {tier.features.map((f) => (
          <li key={f.label} className="flex items-start gap-2">
            {f.included ? (
              <span className="w-[15px] h-[15px] mt-[1px] flex-shrink-0
                                rounded-full bg-green-50 flex items-center
                                justify-center">
                <Check size={9} className="text-green-700 stroke-[2]" />
              </span>
            ) : (
              <span className="w-[15px] h-[15px] mt-[1px] flex-shrink-0
                                rounded-full bg-muted flex items-center
                                justify-center">
                <X size={9} className="text-muted-foreground/40 stroke-[2]" />
              </span>
            )}
            <span className={cn(
              'text-[13px] leading-snug',
              f.included
                ? 'text-muted-foreground'
                : 'text-muted-foreground/40'
            )}>
              {f.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}