import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "./brand-logo";

export function SiteHeader({ onStart }: { onStart: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E2DC]/80 bg-[#FAF8F5]/70 backdrop-blur-xl supports-[backdrop-filter]:bg-[#FAF8F5]/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#" aria-label="이사갈말 홈">
          <BrandLogo />
        </a>
        <nav aria-label="주요 메뉴" className="flex items-center gap-1 md:gap-2">
          <a
            href="#process"
            className="hidden rounded-lg px-3 py-2 text-sm text-[#52525B] transition-colors hover:text-[#18181B] sm:inline-flex"
          >
            서비스 소개
          </a>
          <a
            href="#criteria"
            className="hidden rounded-lg px-3 py-2 text-sm text-[#52525B] transition-colors hover:text-[#18181B] sm:inline-flex"
          >
            비교 기준
          </a>
          <Button
            onClick={onStart}
            className="ml-1 h-9 rounded-lg bg-[#143D2B] px-3.5 text-[13px] text-[#FAF8F5] hover:bg-[#0E2C1F]"
          >
            내 조건으로 비교하기
            <ArrowRight strokeWidth={1.75} data-icon="inline-end" />
          </Button>
        </nav>
      </div>
    </header>
  );
}
