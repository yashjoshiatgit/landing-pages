import { FOOTER_LINKS } from '@/lib/constants'

const BOTTOM_LINKS = ['Privacy', 'Terms', 'Cookies', 'Licenses']

export function Footer() {
  // Add this OUTSIDE the return statement, before the return
  const FOOTER_COLS = [
    { title: 'Product',    links: FOOTER_LINKS.product    },
    { title: 'Developers', links: FOOTER_LINKS.developers },
    { title: 'Company',    links: FOOTER_LINKS.company    },
  ] as const

  return (
    <footer className="bg-background px-15 pt-12 pb-8
                         border-t border-border/40">
      <div className="grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 mb-11">

        {/* Brand col */}
        <div>
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-6 h-6 bg-[#1a1a2e] rounded-[6px]
                             flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M1 6h10M6 1v10M3 3l6 6M9 3L3 9"
                  stroke="#fff"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span className="text-[14px] font-medium text-foreground
                               tracking-tight">
              Nexus Pay
            </span>
          </div>
          <p className="text-[13px] text-muted-foreground leading-[1.65]
                          max-w-[200px]">
            The payments infrastructure for modern businesses.
            Fast, global, developer-first.
          </p>
        </div>

        {/* Link cols */}
        {FOOTER_COLS.map(({ title, links }) => (
          <div key={title}>
            <p className="text-[11.5px] font-medium tracking-[0.06em]
                            uppercase text-muted-foreground mb-3.5">
              {title}
            </p>
            <ul className="flex flex-col gap-[9px] list-none p-0 m-0">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-muted-foreground
                                 hover:text-foreground transition-colors
                                 no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between
                        pt-6 border-t border-border/40">
        <span className="text-[12px] text-muted-foreground/60">
          © 2026 Nexus Technologies Inc. All rights reserved.
        </span>
        <div className="flex gap-5">
          {BOTTOM_LINKS.map((label) => (
            <a
              key={label}
              href="#"
              className="text-[12px] text-muted-foreground/60
                           hover:text-muted-foreground transition-colors
                           no-underline"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}