import { Button } from '@/components/ui/button'

const NAV_LINKS = [
  { label: 'Product', href: '#product' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Developers', href: '#developers' },
  { label: 'Company', href: '#company' },
]

export function Navbar() {
  return (
    <header className="flex items-center justify-between px-10 py-5 border-b border-border/40">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-[#1a1a2e] rounded-lg flex items-center justify-center">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 7h10M7 2v10M4 4l6 6M10 4l-6 6"
              stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
        <span className="text-[15px] font-medium tracking-tight">Nexus Pay</span>
      </div>

      <nav>
        <ul className="flex items-center gap-7 list-none m-0 p-0">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={label}>
              <a href={href}
                className="text-[13.5px] text-muted-foreground hover:text-foreground transition-colors no-underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm">Sign in</Button>
        <Button size="sm" className="bg-[#1a1a2e] hover:bg-[#2d2d4e] text-white">
          Get started
        </Button>
      </div>
    </header>
  )
}