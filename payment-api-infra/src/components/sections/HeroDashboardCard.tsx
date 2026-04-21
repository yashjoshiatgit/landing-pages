import { cn } from '@/lib/utils'

const TRANSACTIONS = [
  {
    icon: '💳',
    name: 'Stripe Connect',
    date: 'Today, 9:41 AM',
    amount: '+$3,200',
    type: 'credit' as const,
    iconBg: 'bg-blue-50',
  },
  {
    icon: '🏦',
    name: 'Bank transfer',
    date: 'Today, 8:15 AM',
    amount: '+$9,500',
    type: 'credit' as const,
    iconBg: 'bg-green-50',
  },
  {
    icon: '⚡',
    name: 'Instant payout',
    date: 'Yesterday',
    amount: '-$18,400',
    type: 'debit' as const,
    iconBg: 'bg-muted',
  },
]

const BAR_HEIGHTS = [38, 52, 45, 70, 62, 80, 88]

export function HeroDashboardCard() {
  return (
    <div className="relative z-10 w-full max-w-[340px] bg-background
                     border border-border/40 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4
                       border-b border-border/40">
        <span className="text-[13px] font-medium tracking-tight">
          Revenue overview
        </span>
        <span className="text-[11px] font-medium bg-green-50 text-green-800
                          px-2 py-0.5 rounded-full">
          Live
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <p className="text-[11.5px] text-muted-foreground tracking-wide mb-1">
          Total this month
        </p>
        <p className="font-serif text-[38px] text-foreground
                       tracking-[-1.5px] leading-none mb-1">
          $84,210
        </p>
        <p className="text-[12px] text-green-700 font-medium mb-5">
          +12.4% from last month
        </p>

        {/* Mini bar chart */}
        <div className="flex items-end gap-1 h-14 mb-5">
          {BAR_HEIGHTS.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-[3px] transition-opacity hover:opacity-75"
              style={{
                height: `${h}%`,
                background: i === BAR_HEIGHTS.length - 1
                  ? '#185FA5'
                  : i === BAR_HEIGHTS.length - 2
                  ? '#378ADD'
                  : '#B5D4F4',
              }}
            />
          ))}
        </div>

        {/* Transactions */}
        <div className="flex flex-col gap-2.5">
          {TRANSACTIONS.map((tx) => (
            <div key={tx.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={cn(
                  'w-[30px] h-[30px] rounded-lg flex items-center justify-center text-[13px]',
                  tx.iconBg
                )}>
                  {tx.icon}
                </div>
                <div>
                  <p className="text-[13px] font-medium leading-none mb-0.5">
                    {tx.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground">{tx.date}</p>
                </div>
              </div>
              <span className={cn(
                'text-[13px] font-medium tracking-tight',
                tx.type === 'credit' ? 'text-green-700' : 'text-foreground'
              )}>
                {tx.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}