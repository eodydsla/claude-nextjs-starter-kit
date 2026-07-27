import {
  ArrowRightIcon,
  ComponentIcon,
  MoonStarIcon,
  PaletteIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TerminalIcon,
  ZapIcon,
} from "lucide-react";

import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: ZapIcon,
    title: "Next.js 16",
    description:
      "App Router와 Turbopack이 기본입니다. 서버 컴포넌트로 시작하고 필요한 곳에만 클라이언트 컴포넌트를 씁니다.",
  },
  {
    icon: PaletteIcon,
    title: "Tailwind CSS v4",
    description:
      "설정 파일 없이 CSS의 @theme 으로 디자인 토큰을 정의합니다. 색상은 전부 OKLCH 기반입니다.",
  },
  {
    icon: ComponentIcon,
    title: "shadcn/ui",
    description:
      "Base UI 프리미티브 위에 올라간 복사-소유 방식 컴포넌트. 코드가 프로젝트 안에 있어 자유롭게 고칠 수 있습니다.",
  },
  {
    icon: MoonStarIcon,
    title: "다크모드",
    description:
      "next-themes 기반 class 전략. Light / Dark / System 을 지원하고 새로고침해도 깜빡임이 없습니다.",
  },
  {
    icon: ShieldCheckIcon,
    title: "TypeScript strict",
    description:
      "strict 모드와 @/* 경로 별칭이 켜져 있습니다. 빌드 시 타입 검사가 함께 실행됩니다.",
  },
  {
    icon: SparklesIcon,
    title: "ESLint 9 flat config",
    description:
      "eslint.config.mjs 기반 최신 설정. Next.js 16부터 next lint 대신 eslint 를 직접 실행합니다.",
  },
];

const steps = [
  { command: "npm run dev", description: "개발 서버 실행 (localhost:3000)" },
  {
    command: "npx shadcn@latest add [component]",
    description: "shadcn 컴포넌트 추가",
  },
  { command: "npm run build", description: "프로덕션 빌드" },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
          <span className="font-mono text-sm font-medium">starter-kit</span>
          <ModeToggle />
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <section className="flex flex-col items-center gap-6 py-20 text-center sm:py-28">
          <span className="text-muted-foreground inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs">
            <SparklesIcon className="size-3.5" />
            Next.js 16 · Tailwind v4 · shadcn/ui
          </span>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            바로 만들기 시작할 수 있는
            <br />
            웹 개발 스타터킷
          </h1>
          <p className="text-muted-foreground max-w-xl text-base text-pretty sm:text-lg">
            각 스택의 공식 설치 가이드를 그대로 따라 구성했습니다. 설정에 시간을
            쓰지 말고 바로 기능부터 만드세요.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              render={
                <a href="#start">
                  시작하기
                  <ArrowRightIcon data-icon="inline-end" />
                </a>
              }
            />
            <Button
              size="lg"
              variant="outline"
              render={
                <a
                  href="https://nextjs.org/docs"
                  target="_blank"
                  rel="noreferrer"
                >
                  문서 보기
                </a>
              }
            />
          </div>
        </section>

        <section className="grid gap-4 pb-20 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="h-full">
              <CardHeader>
                <feature.icon className="text-muted-foreground size-5" />
                <CardTitle className="mt-3">{feature.title}</CardTitle>
                <CardDescription className="mt-1.5 leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>

        <section id="start" className="scroll-mt-20 pb-24">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TerminalIcon className="size-4" />
                시작하기
              </CardTitle>
              <CardDescription>
                아래 명령어로 개발을 시작하세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              {steps.map((step) => (
                <div
                  key={step.command}
                  className="flex flex-col gap-1 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <code className="font-mono text-sm">{step.command}</code>
                  <span className="text-muted-foreground text-xs">
                    {step.description}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t">
        <div className="text-muted-foreground mx-auto w-full max-w-5xl px-6 py-6 text-xs">
          Next.js 16.2.12 · Tailwind CSS 4.3.3 · shadcn/ui 4.15.0 · Base UI 1.6.0
        </div>
      </footer>
    </div>
  );
}
