# Next.js Starter Kit

Next.js 16 + Tailwind CSS v4 + shadcn/ui(Base UI) + 다크모드 베이스라인.
각 스택은 아래 공식 설치 가이드를 그대로 따라 구성했습니다.

- https://nextjs.org/docs/app/getting-started/installation
- https://tailwindcss.com/docs/installation/framework-guides/nextjs
- https://ui.shadcn.com/docs/installation/next
- https://ui.shadcn.com/docs/dark-mode/next

## 스택

| 패키지 | 설치 버전 |
| --- | --- |
| next | 16.2.12 (App Router · Turbopack) |
| react / react-dom | 19.2.4 |
| tailwindcss / @tailwindcss/postcss | 4.3.3 |
| shadcn (CLI + `shadcn/tailwind.css`) | 4.15.0 |
| @base-ui/react | 1.6.0 |
| next-themes | 0.4.6 |
| lucide-react | 1.27.0 |
| sonner | 2.0.7 |
| tw-animate-css | 1.4.0 |

## 시작하기

```bash
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드 (Turbopack)
npm run start    # 프로덕션 서버
npm run lint     # eslint  (Next.js 16에서 `next lint` 는 폐지됨)
npm run lint:fix # eslint --fix
```

## 구조

```
src/
├─ app/
│  ├─ layout.tsx     # ThemeProvider + suppressHydrationWarning + Toaster
│  ├─ page.tsx       # 스타터 랜딩 페이지
│  └─ globals.css    # @import "tailwindcss" / tw-animate-css / shadcn, OKLCH 토큰
├─ components/
│  ├─ ui/            # shadcn 컴포넌트 (button, card, dropdown-menu, input, label, sonner)
│  ├─ theme-provider.tsx
│  └─ mode-toggle.tsx
└─ lib/utils.ts      # cn()
```

## 컴포넌트 추가

```bash
npx shadcn@latest add [component]
```

`components.json` 은 `style: "base-nova"`, `baseColor: "neutral"`, `cssVariables: true` 로
초기화되어 있습니다. `style`, `baseColor`, `cssVariables` 는 초기화 이후 변경할 수 없습니다.

## 다크모드

`next-themes` 를 `attribute="class"` 로 사용하고, `globals.css` 의
`@custom-variant dark (&:is(.dark *))` 와 맞물려 동작합니다.
헤더의 `ModeToggle` 로 Light / Dark / System 을 전환할 수 있습니다.

## 참고

- Tailwind v4 이므로 `tailwind.config.{js,ts}` 는 없습니다. 테마는 `globals.css` 의
  `@theme inline` 에서 정의합니다.
- git 은 이 환경에 설치되어 있지 않아 저장소 초기화를 건너뛰었습니다.
  git 설치 후 `git init` 하면 됩니다 (`.gitignore` 는 이미 생성됨).
