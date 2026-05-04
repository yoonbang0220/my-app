export const SITE_META = {
  name: 'NextStarter',
  description: '빠르게 시작하는 모던 Next.js 웹 스타터킷',
  url: 'https://github.com',
}

export interface NavItem {
  href: string
  label: string
  icon?: string
}

export const MAIN_NAV: NavItem[] = [
  { href: '/', label: '홈' },
  { href: '/dashboard', label: '대시보드' },
]

export const DASHBOARD_NAV: NavItem[] = [
  { href: '/dashboard', label: '대시보드', icon: 'LayoutDashboard' },
  { href: '/dashboard/analytics', label: '분석', icon: 'BarChart3' },
  { href: '/dashboard/users', label: '사용자', icon: 'Users' },
  { href: '/dashboard/settings', label: '설정', icon: 'Settings' },
]

export const FOOTER_LINKS = [
  {
    section: '제품',
    links: [
      { href: '/', label: '홈' },
      { href: '/dashboard', label: '대시보드' },
    ],
  },
  {
    section: '문서',
    links: [
      { href: '/login', label: '로그인' },
      { href: '/register', label: '회원가입' },
    ],
  },
  {
    section: '법적 고지',
    links: [
      { href: '#', label: '개인정보처리방침' },
      { href: '#', label: '이용약관' },
    ],
  },
]
