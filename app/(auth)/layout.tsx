import Link from 'next/link'
import { Zap } from 'lucide-react'
import { SITE_META } from '@/lib/constants'

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 px-4">
      <Link
        href="/"
        className="mb-8 flex items-center gap-2 text-xl font-bold text-foreground"
      >
        <Zap className="size-5 text-primary" />
        {SITE_META.name}
      </Link>
      {children}
    </div>
  )
}
