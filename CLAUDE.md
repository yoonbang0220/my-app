# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ 중요: Next.js v16 주의사항

이 프로젝트는 **Next.js v16.2.4** 를 사용합니다. 훈련 데이터의 Next.js와 API·컨벤션·파일 구조가 다를 수 있습니다. 코드 작성 전 반드시 `node_modules/next/dist/docs/` 의 관련 가이드를 먼저 확인하고, deprecation 경고를 무시하지 마세요.

## 개발 명령어

```bash
npm run dev      # 개발 서버 (Turbopack 기본 적용)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 실행
npm run lint     # ESLint 검사
```

테스트 설정은 없습니다.

## 기술 스택

- **Next.js 16** / **React 19** / **TypeScript 5 strict**
- **Tailwind CSS v4** — `tailwind.config.js` 없음, `@tailwindcss/postcss` 플러그인 방식
- **ShadcnUI** — `radix-ui` 모노레포 패키지 사용 (개별 `@radix-ui/*` 패키지 아님)
- **TanStack Query v5** — `staleTime: 60s` 기본값
- **TanStack Table v8** — DataTable 정렬·페이지네이션
- **React Hook Form + Zod v4** — `@hookform/resolvers` 연동
- **next-themes** — 라이트/다크/시스템 모드, FOWT 없음
- **date-fns v4** + **lucide-react v1** + **sonner v2**

## 라우트 구조 및 레이아웃

라우트 그룹(Route Groups)으로 레이아웃을 분리합니다.

```
app/
├── (marketing)/          # Header + Footer 레이아웃
│   └── layout.tsx        → components/layout/header.tsx + footer.tsx
│   (홈 페이지 포함)
├── (auth)/               # 중앙 정렬 로고+카드 레이아웃
│   ├── login/page.tsx
│   └── register/page.tsx
├── dashboard/            # 사이드바 + 헤더 레이아웃
│   ├── layout.tsx        → Sidebar + DashHeader + ScrollArea
│   ├── page.tsx          # 메인 대시보드
│   ├── analytics/page.tsx
│   ├── users/page.tsx
│   └── settings/page.tsx
└── not-found.tsx
```

## 핵심 설계 패턴

### 내비게이션 중앙 관리
`lib/constants.ts` 의 `DASHBOARD_NAV` 배열이 사이드바 메뉴와 헤더 타이틀을 동시에 제어합니다. **새 대시보드 페이지 추가 시 반드시 이 배열에도 항목을 추가**하고, 대응하는 `app/dashboard/<name>/page.tsx` 를 생성해야 합니다.

```ts
// lib/constants.ts
export const DASHBOARD_NAV: NavItem[] = [
  { href: '/dashboard', label: '대시보드', icon: 'LayoutDashboard' },
  // 추가 시 여기에 등록 + app/dashboard/<name>/page.tsx 생성
]
```

아이콘은 `components/layout/sidebar-nav.tsx` 의 `ICONS` 맵에 lucide-react 컴포넌트를 추가로 등록해야 사용 가능합니다.

### ShadcnUI 컴포넌트
- `components/ui/` 에 있으며 `radix-ui` (모노레포) 기반입니다.
- `Button` 의 `size` 에는 커스텀 값 `icon-sm`, `icon-xs`, `icon-lg` 가 있습니다.
- 컴포넌트에 `data-slot` 속성이 있으며, Tailwind에서 `data-[slot=...]` 셀렉터로 타겟팅합니다.

### 폼 패턴
모든 폼은 `lib/schemas.ts` 에 Zod 스키마를 정의하고, `components/forms/` 에서 React Hook Form으로 구현합니다.

### 전역 Provider 구조
`app/layout.tsx` 에서 아래 순서로 중첩됩니다:
```
ThemeProvider → QueryProvider → TooltipProvider → {children} + Toaster
```
`<html>` 에 `suppressHydrationWarning` 이 필수입니다 (next-themes 요구사항).

### 정적 파일
`public/` 에 위치. 아바타 등 플레이스홀더는 `avatar.svg` 를 사용합니다.
