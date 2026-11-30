"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  Briefcase,
  Bus,
  GraduationCap,
  Home,
  Landmark,
  ShieldCheck,
  Trees,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

function StepLabel({ step, title }: { step: string; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="rounded-md border border-[#E6E2DC] bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-[#52525B]">
        {step}
      </span>
      <h3 className="text-[17px] font-semibold tracking-tight text-[#18181B]">
        {title}
      </h3>
    </div>
  );
}

function BaselineCard() {
  const fields = [
    { label: "보증금", value: "20,000", unit: "만 원", icon: Wallet },
    { label: "월세", value: "65", unit: "만 원", icon: Wallet },
    { label: "전용 평수", value: "18", unit: "평", icon: Home },
    { label: "출근지", value: "강남역 2호선", unit: "", icon: Briefcase },
  ];
  return (
    <motion.article
      {...reveal}
      transition={{ duration: 0.5 }}
      className="flex flex-col rounded-2xl border border-[#E6E2DC] bg-white p-6 lg:col-span-2"
    >
      <StepLabel step="01" title="현재 집 기준점 설정" />
      <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
        지금 사는 집의 조건이 모든 비교의 출발점이 됩니다.
      </p>
      <div className="mt-6 flex flex-1 flex-col gap-2.5 rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] p-3">
        {fields.map((f) => (
          <div
            key={f.label}
            className="flex items-center justify-between gap-3 rounded-lg border border-[#E6E2DC] bg-white px-3 py-2.5"
          >
            <span className="flex items-center gap-2 text-[13px] text-[#52525B]">
              <f.icon className="size-3.5" strokeWidth={1.75} />
              {f.label}
            </span>
            <span className="text-sm font-semibold tabular-nums tracking-tight text-[#18181B]">
              {f.value}
              {f.unit && (
                <span className="ml-1 text-xs font-normal text-[#52525B]">
                  {f.unit}
                </span>
              )}
            </span>
          </div>
        ))}
        <div className="mt-1 flex h-9 items-center justify-center rounded-lg bg-[#143D2B] text-[13px] font-medium text-[#FAF8F5]">
          기준점 저장
        </div>
      </div>
    </motion.article>
  );
}

const INDICATORS: { name: string; icon: LucideIcon; current: number; candidate: number }[] = [
  { name: "경제성", icon: Wallet, current: 58, candidate: 74 },
  { name: "교통·통근", icon: Bus, current: 81, candidate: 69 },
  { name: "생활환경", icon: Trees, current: 64, candidate: 78 },
  { name: "주택 특성", icon: Home, current: 52, candidate: 66 },
  { name: "안전", icon: ShieldCheck, current: 72, candidate: 75 },
  { name: "교육", icon: GraduationCap, current: 60, candidate: 57 },
  { name: "복지문화", icon: Landmark, current: 55, candidate: 71 },
];

function IndicatorCard() {
  return (
    <motion.article
      {...reveal}
      transition={{ duration: 0.5, delay: 0.08 }}
      className="flex flex-col rounded-2xl border border-[#E6E2DC] bg-white p-6 lg:col-span-4"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <StepLabel step="02" title="7대 지표 AI 다각도 분석" />
          <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
            현재 동네와 후보 동네를 같은 잣대로 나란히 놓고 비교합니다.
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#52525B]">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#D4CEC5]" aria-hidden="true" />
            현재 · 송파구 문정동
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-[#143D2B]" aria-hidden="true" />
            후보 · 성동구 성수동1가
          </span>
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="7가지 비교 지표">
        {INDICATORS.map((i) => (
          <li
            key={i.name}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E2DC] bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#18181B]"
          >
            <i.icon className="size-3.5 text-[#2D6A4F]" strokeWidth={1.75} />
            {i.name}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-3.5">
        {INDICATORS.map((i, idx) => {
          const diff = i.candidate - i.current;
          return (
            <div key={i.name} className="grid grid-cols-[72px_1fr_44px] items-center gap-3">
              <span className="text-[13px] text-[#52525B]">{i.name}</span>
              <div className="relative flex h-5 flex-col justify-center gap-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F3EFEA]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${i.current}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 + idx * 0.04 }}
                    className="h-full rounded-full bg-[#D4CEC5]"
                  />
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F3EFEA]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${i.candidate}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.15 + idx * 0.04 }}
                    className="h-full rounded-full bg-[#143D2B]"
                  />
                </div>
              </div>
              <span
                className={`text-right text-xs font-semibold tabular-nums ${
                  diff >= 0 ? "text-[#2D6A4F]" : "text-[#B45309]"
                }`}
              >
                {diff >= 0 ? `+${diff}` : diff}
              </span>
            </div>
          );
        })}
      </div>
    </motion.article>
  );
}

function ReportCard() {
  return (
    <motion.article
      {...reveal}
      transition={{ duration: 0.5, delay: 0.12 }}
      className="grid gap-8 rounded-2xl border border-[#E6E2DC] bg-white p-6 lg:col-span-6 lg:grid-cols-[1fr_1.4fr] lg:p-8"
    >
      <div className="flex flex-col">
        <StepLabel step="03" title="재계약 vs 이사 최종 리포트" />
        <p className="mt-2 text-sm leading-relaxed text-[#52525B]">
          복잡한 숫자 대신, 지금 내려야 할 결정을 한 문장으로 정리해 드립니다.
        </p>
        <blockquote className="mt-6 rounded-xl border border-[#2D6A4F]/20 bg-[#E8EFE9] p-5">
          <p className="text-[17px] font-semibold leading-relaxed tracking-tight text-[#143D2B] text-pretty">
            {"“"}월세는 <span className="tabular-nums">7만 원</span> 줄지만,
            이사 초기비용 회수까지 약{" "}
            <span className="tabular-nums">26개월</span>이 걸려요.{"”"}
          </p>
          <footer className="mt-3 text-xs text-[#2D6A4F]">
            계약 기간 24개월 기준 · 재계약이 소폭 유리
          </footer>
        </blockquote>
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] p-4">
            <p className="text-xs text-[#52525B]">재계약 · 문정동</p>
            <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-[#18181B]">
              65<span className="ml-0.5 text-sm font-medium text-[#52525B]">만 원/월</span>
            </p>
            <p className="mt-1 text-xs tabular-nums text-[#52525B]">
              초기비용 0원 · 통근 38분
            </p>
          </div>
          <div className="rounded-xl border border-[#143D2B] bg-white p-4">
            <p className="text-xs text-[#143D2B]">이사 · 성수동1가</p>
            <p className="mt-2 flex items-baseline gap-1.5 text-2xl font-semibold tabular-nums tracking-tight text-[#18181B]">
              58<span className="text-sm font-medium text-[#52525B]">만 원/월</span>
              <span className="inline-flex items-center text-xs font-semibold text-[#2D6A4F]">
                <ArrowDownRight className="size-3.5" strokeWidth={1.75} />7
              </span>
            </p>
            <p className="mt-1 text-xs tabular-nums text-[#52525B]">
              초기비용 182만 원 · 통근 31분
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#E6E2DC] p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#52525B]">초기비용 회수 시점</span>
            <span className="font-semibold tabular-nums text-[#18181B]">
              26개월 / 계약 24개월
            </span>
          </div>
          <div className="relative mt-3 h-2 rounded-full bg-[#F3EFEA]">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="h-full rounded-full bg-[#143D2B]"
            />
            <span
              className="absolute top-1/2 h-4 w-px -translate-y-1/2 bg-[#B45309]"
              style={{ left: `${(24 / 26) * 100}%` }}
              aria-hidden="true"
            />
          </div>
          <div className="mt-2 flex justify-between text-[11px] tabular-nums text-[#52525B]">
            <span>0개월</span>
            <span className="text-[#B45309]">계약 만료 24개월</span>
            <span>26개월</span>
          </div>
        </div>

        <dl className="grid grid-cols-3 divide-x divide-[#E6E2DC] rounded-xl border border-[#E6E2DC] text-center">
          {[
            { k: "중개수수료", v: "72만" },
            { k: "이사·청소", v: "95만" },
            { k: "기타 정착비", v: "15만" },
          ].map((row) => (
            <div key={row.k} className="px-2 py-3">
              <dt className="text-[11px] text-[#52525B]">{row.k}</dt>
              <dd className="mt-1 text-sm font-semibold tabular-nums text-[#18181B]">
                {row.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.article>
  );
}

export function BentoSection() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-t border-[#E6E2DC] bg-[#F3EFEA]/40 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div {...reveal} transition={{ duration: 0.5 }} className="max-w-2xl">
          <p className="text-sm font-medium text-[#2D6A4F]">분석 프로세스</p>
          <h2 className="mt-3 text-balance text-[28px] font-semibold leading-snug tracking-tight text-[#18181B] md:text-4xl">
            감이나 광고 매물이 아닌,
            <br className="hidden sm:block" /> 공공데이터와 7가지 동네 지표로
            판단합니다
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 lg:grid-cols-6">
          <BaselineCard />
          <IndicatorCard />
          <ReportCard />
        </div>
      </div>
    </section>
  );
}
