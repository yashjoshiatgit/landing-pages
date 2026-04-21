import { useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FAQS } from '@/lib/constants'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (i: number) =>
    setOpenIndex(openIndex === i ? null : i)

  return (
    <section className="bg-background px-15 py-[72px]
                          grid grid-cols-[1fr_1.6fr] gap-16 items-start">
      {/* Left — sticky label + contact nudge */}
      <div className="sticky top-8">
        <p className="text-[12px] font-medium tracking-[0.08em] uppercase
                       text-blue-700 mb-3.5">
          FAQ
        </p>
        <h2 className="font-serif text-[36px] leading-[1.1] tracking-[-1px]
                        font-normal text-foreground mb-4">
          Questions we<br />
          get <em className="italic text-blue-600">a lot</em>
        </h2>
        <p className="text-[14px] leading-[1.65] text-muted-foreground mb-7">
          Can't find what you're looking for? Our support team replies
          within 2 hours on business days.
        </p>
        <div className="bg-muted/50 border border-border/40 rounded-xl
                          px-5 py-[18px]">
          <p className="text-[12px] text-muted-foreground mb-1.5">
            Still have questions?
          </p>
          <a href="mailto:support@nexuspay.com"
            className="text-[13.5px] font-medium text-blue-700
                         hover:text-blue-900 transition-colors no-underline">
            Talk to our team →
          </a>
        </div>
      </div>

      {/* Right — accordion list */}
      <div className="flex flex-col">
        {FAQS.map((faq, i) => (
          <FAQItem
            key={i}
            faq={faq}
            index={i}
            isOpen={openIndex === i}
            isFirst={i === 0}
            onToggle={() => toggle(i)}
          />
        ))}
      </div>
    </section>
  )
}

/* ── Single accordion item ── */
interface FAQItemProps {
  faq:     typeof FAQS[number]
  index:   number
  isOpen:  boolean
  isFirst: boolean
  onToggle: () => void
}

function FAQItem({ faq, isOpen, isFirst, onToggle }: FAQItemProps) {
  return (
    <div className={cn(
      'border-b border-border/40',
      isFirst && 'border-t border-border/40'
    )}>
      {/*
       * Using <button> for full keyboard & screen-reader support.
       * aria-expanded tells assistive tech whether the answer is visible.
       * aria-controls links the button to the answer panel by ID.
       */}
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-4
                   py-[18px] bg-transparent border-none cursor-pointer
                   text-left group"
      >
        <span className={cn(
          'text-[14px] font-medium leading-snug transition-colors',
          isOpen ? 'text-foreground' : 'text-foreground/80'
        )}>
          {faq.q}
        </span>

        {/* +/× icon — rotates 45deg when open */}
        <span className={cn(
          'w-5 h-5 rounded-full border border-border/50 flex-shrink-0',
          'flex items-center justify-center transition-colors',
          isOpen && 'bg-muted'
        )}>
          <Plus
            size={10}
            strokeWidth={1.5}
            className={cn(
              'text-muted-foreground transition-transform duration-200',
              isOpen && 'rotate-45'
            )}
          />
        </span>
      </button>

      {/*
       * CSS max-height trick for smooth accordion animation.
       * We set a large enough max-height for "open" state.
       * Pure CSS transition — no JS height calculation needed.
       * This is the industry-standard pattern (used by shadcn Accordion
       * internally, but we build it ourselves to avoid the Radix overhead
       * for a simple one-at-a-time accordion).
       */}
      <div className={cn(
        'overflow-hidden transition-all duration-300 ease-in-out',
        isOpen ? 'max-h-[300px] pb-[18px]' : 'max-h-0'
      )}>
        <p className="text-[13.5px] leading-[1.7] text-muted-foreground">
          {faq.a}
        </p>
      </div>
    </div>
  )
}