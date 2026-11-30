import {
  ArrowRight,
  Bus,
  GraduationCap,
  Home,
  Landmark,
  ShieldCheck,
  Trees,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const CRITERIA = [
  { name: "경제성", desc: "보증금·월세 시세와 관리비, 이사 초기비용", icon: Wallet },
  { name: "교통·통근", desc: "출근지까지 대중교통 소요 시간과 환승 횟수", icon: Bus },
  { name: "생활환경", desc: "공원·마트·병원 등 생활 편의시설 접근성", icon: Trees },
  { name: "주택 특성", desc: "평수 대비 가격, 건축 연도와 주택 유형", icon: Home },
  { name: "안전", desc: "범죄 발생률, CCTV·보안등 밀도", icon: ShieldCheck },
  { name: "교육", desc: "학교·학원가 접근성과 도서관 인프라", icon: GraduationCap },
  { name: "복지문화", desc: "공공 문화시설과 복지 서비스 커버리지", icon: Landmark },
];

export function CriteriaSection({ onStart }: { onStart: () => void }) {
  return (
    <section id="criteria" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#2D6A4F]">비교 기준</p>
            <h2 className="mt-3 text-balance text-[28px] font-semibold leading-snug tracking-tight text-[#18181B] md:text-4xl">
              살아보기 전엔 알 수 없던 것들을, 7가지 숫자로
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#52525B]">
            국토교통부 실거래가, 서울 열린데이터광장 등 공공데이터를 기반으로
            매월 갱신됩니다.
          </p>
        </div>

        <ul className="mt-12 grid overflow-hidden rounded-2xl border border-[#E6E2DC] bg-[#E6E2DC] sm:grid-cols-2 lg:grid-cols-4 gap-px">
          {CRITERIA.map((c, i) => (
            <li key={c.name} className="flex flex-col gap-3 bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-lg border border-[#E6E2DC] bg-[#FAF8F5]">
                  <c.icon className="size-4 text-[#143D2B]" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                  0{i + 1}
                </span>
              </div>
              <h3 className="text-base font-semibold tracking-tight text-[#18181B]">
                {c.name}
              </h3>
              <p className="text-sm leading-relaxed text-[#52525B]">{c.desc}</p>
            </li>
          ))}
          <li className="flex flex-col justify-between gap-6 bg-[#143D2B] p-6">
            <p className="text-base font-semibold leading-snug tracking-tight text-[#FAF8F5]">
              내 조건이라면
              <br />
              어떤 결과가 나올까요?
            </p>
            <Button
              onClick={onStart}
              className="h-10 w-fit rounded-lg bg-[#FAF8F5] px-4 text-[13px] text-[#143D2B] hover:bg-white"
            >
              무료로 비교 시작하기
              <ArrowRight strokeWidth={1.75} data-icon="inline-end" />
            </Button>
          </li>
        </ul>
      </div>
    </section>
  );
}
