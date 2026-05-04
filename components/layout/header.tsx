import Link from 'next/link'
import { Zap } from 'lucide-react'
import { HeaderNav } from '@/components/layout/header-nav'
import { MAIN_NAV, SITE_META } from '@/lib/constants'

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* 로고 */}
        <Link
          href="/"
          className="flex items-center gap-2 text-foreground font-bold text-lg"
        >
          <Zap className="size-5 text-primary" />
          {SITE_META.name}
        </Link>

        {/* 데스크탑 내비게이션 */}
        <nav className="hidden md:flex items-center gap-1">
          {MAIN_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* 우측 액션 (Client Component) */}
        <HeaderNav />
      </div>
    </header>
  )
}
