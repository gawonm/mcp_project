"use client";

import { motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KakaoIcon } from "./kakao-icon";
import { SeoulMagnifierMap } from "./seoul-magnifier-map";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function Hero({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(60%_60%_at_70%_0%,#E8EFE9_0%,rgba(250,248,245,0)_70%)]"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-14 pb-20 md:px-8 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-28">
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.08 }}
          className="flex flex-col items-start"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#2D6A4F]/20 bg-[#E8EFE9] px-3 py-1 text-[13px] font-medium text-[#143D2B]"
          >
            <Sparkles className="size-3.5" strokeWidth={1.75} />
            서울 전월세 세입자 맞춤 동네 분석
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-balance text-[34px] font-semibold leading-[1.22] tracking-tight text-[#18181B] sm:text-[44px] lg:text-[52px]"
          >
            지금 집에 재계약할까,
            <br />
            <span className="text-[#143D2B]">새로운 동네로 이사할까?</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-[30rem] text-pretty text-base leading-relaxed text-[#52525B] md:text-[17px]"
          >
            현재 집의 주거비와 평수를 기준으로 서울의 후보 동네를 추리고,
            7가지 핵심 지표로 재계약과 이사의 유불리를 객관적으로 비교해
            드립니다.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <Button
              onClick={onStart}
              className="h-12 rounded-xl bg-[#FEE500] px-5 text-[15px] font-semibold text-[#191919] hover:bg-[#F5DC00]"
            >
              <KakaoIcon className="size-[18px]" />
              카카오톡으로 3초 만에 시작하기
            </Button>
            <Button
              variant="outline"
              className="h-12 rounded-xl border-[#E6E2DC] bg-white px-5 text-[15px] text-[#18181B] hover:bg-[#F3EFEA]"
              render={<a href="#map" />}
              nativeButton={false}
            >
              <MapPin strokeWidth={1.75} />
              동네 먼저 둘러보기
            </Button>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-4 text-sm text-[#52525B]">
            카카오 계정이 없으신가요?{" "}
            <button
              type="button"
              onClick={onStart}
              className="font-medium text-[#143D2B] underline decoration-[#2D6A4F]/30 underline-offset-4 transition-colors hover:decoration-[#2D6A4F]"
            >
              이메일로 로그인
            </button>
          </motion.p>

          <motion.dl
            variants={fadeUp}
            className="mt-10 grid w-full max-w-md grid-cols-3 gap-4 border-t border-[#E6E2DC] pt-6"
          >
            {[
              { label: "분석 대상 자치구", value: "25" },
              { label: "핵심 비교 지표", value: "7" },
              { label: "공공데이터 출처", value: "12+" },
            ].map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-[#52525B]">{item.label}</dt>
                <dd className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-[#18181B]">
                  {item.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          id="map"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="scroll-mt-24"
        >
          <SeoulMagnifierMap />
        </motion.div>
      </div>
    </section>
  );
}
