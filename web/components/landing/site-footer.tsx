import { BrandLogo } from "./brand-logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#E6E2DC]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-[#52525B] md:flex-row md:items-center md:justify-between md:px-8">
        <BrandLogo />
        <p className="text-xs">
          {"© 2026 이사갈말. 분석 결과는 참고용이며 실제 계약 조건과 다를 수 있습니다."}
        </p>
      </div>
    </footer>
  );
}
