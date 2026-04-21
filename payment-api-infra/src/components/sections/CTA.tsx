import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { CheckCircle2 } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { waitlistSchema, type WaitlistInput } from '@/lib/validations'
import { submitWaitlist } from '@/services/waitlist'
import { CTA_TRUST_ITEMS } from '@/lib/constants'

export function CTA() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WaitlistInput>({
    resolver: zodResolver(waitlistSchema),
  })

  const mutation = useMutation({ mutationFn: submitWaitlist })

  const onSubmit = (data: WaitlistInput) => mutation.mutate(data)

  return (
    <section className="bg-muted/30 px-10 py-20 text-center">
      <p className="text-[12px] font-medium tracking-[0.08em] uppercase
                     text-blue-700 mb-4">
        Get started
      </p>

      <h2 className="font-serif text-[44px] leading-[1.08] tracking-[-1.5px]
                      font-normal text-foreground mb-4">
        Ready to move{' '}
        <em className="italic text-blue-600">faster?</em>
      </h2>

      <p className="text-[14px] text-muted-foreground leading-[1.65]
                     max-w-[420px] mx-auto mb-9">
        Join 4,200+ teams already processing payments with Nexus.
        Free to start, no credit card required.
      </p>

      {mutation.isSuccess ? (
        <div className="flex items-center justify-center gap-2 text-green-700
                          text-[14px] font-medium mb-4">
          <CheckCircle2 size={16} />
          You're on the list. We'll be in touch shortly.
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex gap-2 max-w-[400px] mx-auto mb-4"
        >
          <div className="flex-1">
            <Input
              {...register('email')}
              type="email"
              placeholder="you@company.com"
              className={cn(
                'h-[42px] bg-background border-border/40 text-foreground',
                'placeholder:text-muted-foreground focus-visible:ring-blue-500',
                'focus-visible:border-blue-500',
                errors.email && 'border-red-500'
              )}
            />
            {errors.email && (
              <p className="text-[11.5px] text-red-500 mt-1 text-left">
                {errors.email.message}
              </p>
            )}
          </div>
          <Button
            type="submit"
            disabled={mutation.isPending}
            className="h-[42px] px-5 bg-[#1a1a2e] hover:bg-[#2d2d4e]
                         text-white border-0 whitespace-nowrap"
          >
            {mutation.isPending ? 'Joining...' : 'Start for free'}
          </Button>
        </form>
      )}

      {mutation.isError && (
        <p className="text-[12px] text-red-500 mb-3">
          {(mutation.error as Error).message}
        </p>
      )}

      <p className="text-[12px] text-muted-foreground">
        By signing up you agree to our{' '}
        <a href="/terms" className="text-blue-700 hover:text-blue-900">
          Terms
        </a>
        {' '}and{' '}
        <a href="/privacy" className="text-blue-700 hover:text-blue-900">
          Privacy Policy
        </a>.
      </p>

      <div className="flex items-center justify-center gap-6 mt-11
                        pt-11 border-t border-border/40">
        {CTA_TRUST_ITEMS.map((item) => (
          <div key={item} className="flex items-center gap-1.5
                                      text-[12.5px] text-muted-foreground">
            <span className="w-1.5 h-1.5 rounded-full bg-green-600
                               flex-shrink-0 inline-block" />
            {item}
          </div>
        ))}
      </div>
    </section>
  )
}