'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { MAIN_NAV } from '@/lib/constants'

export function HeaderNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* 데스크탑: 우측 액션 */}
      <div className="hidden md:flex items-center gap-2">
        <ThemeToggle />
        <Button variant="ghost" size="sm" asChild>
          <Link href="/login">로그인</Link>
        </Button>
        <Button size="sm" asChild>
          <Link href="/register">시작하기</Link>
        </Button>
      </div>

      {/* 모바일: 햄버거 + 토글 */}
      <div className="flex md:hidden items-center gap-1">
        <ThemeToggle />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="메뉴 열기"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {/* 모바일 드로어 메뉴 */}
      {isOpen && (
        <div className="absolute inset-x-0 top-16 z-50 border-b bg-background shadow-md md:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-1">
            {MAIN_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t pt-3">
              <Button variant="outline" size="sm" asChild>
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  로그인
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register" onClick={() => setIsOpen(false)}>
                  시작하기
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
