import Link from 'next/link'
import { GitBranch, MessageCircle } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { SITE_META, FOOTER_LINKS } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {/* 브랜드 */}
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="text-lg font-bold text-foreground">
              {SITE_META.name}
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              {SITE_META.description}
            </p>
            <div className="mt-4 flex gap-3">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <GitBranch className="size-5" />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <MessageCircle className="size-5" />
              </Link>
            </div>
          </div>

          {/* 링크 섹션 */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.section}>
              <h3 className="text-sm font-semibold text-foreground">
                {group.section}
              </h3>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8" />

        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {SITE_META.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
