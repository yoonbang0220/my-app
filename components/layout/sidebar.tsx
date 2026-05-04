import Link from 'next/link'
import { Zap } from 'lucide-react'
import { SidebarNav } from '@/components/layout/sidebar-nav'
import { SITE_META } from '@/lib/constants'

export function Sidebar() {
  return (
    <div className="flex h-full flex-col">
      {/* 사이드바 헤더 (로고) */}
      <div className="flex h-16 shrink-0 items-center border-b px-4 bg-sidebar">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-sidebar-foreground"
        >
          <Zap className="size-5 text-sidebar-primary" />
          <span className="text-sm">{SITE_META.name}</span>
        </Link>
      </div>

      {/* 내비게이션 (Client Component) */}
      <SidebarNav />
    </div>
  )
}
