"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { MousePointerClick, Pin } from "lucide-react";

type District = {
  gu: string;
  dong: string;
  col: number;
  row: number;
};

const DISTRICTS: District[] = [
  { gu: "은평구", dong: "불광동", col: 1, row: 0 },
  { gu: "강북구", dong: "수유동", col: 3, row: 0 },
  { gu: "도봉구", dong: "창동", col: 4, row: 0 },
  { gu: "노원구", dong: "상계동", col: 5, row: 0 },
  { gu: "서대문구", dong: "연희동", col: 1, row: 1 },
  { gu: "종로구", dong: "부암동", col: 2, row: 1 },
  { gu: "성북구", dong: "정릉동", col: 3, row: 1 },
  { gu: "동대문구", dong: "회기동", col: 4, row: 1 },
  { gu: "중랑구", dong: "면목동", col: 5, row: 1 },
  { gu: "마포구", dong: "망원동", col: 1, row: 2 },
  { gu: "중구", dong: "신당동", col: 2, row: 2 },
  { gu: "용산구", dong: "이태원동", col: 3, row: 2 },
  { gu: "성동구", dong: "성수동1가", col: 4, row: 2 },
  { gu: "광진구", dong: "자양동", col: 5, row: 2 },
  { gu: "강서구", dong: "마곡동", col: 0, row: 3 },
  { gu: "양천구", dong: "목동", col: 1, row: 3 },
  { gu: "영등포구", dong: "여의도동", col: 2, row: 3 },
  { gu: "동작구", dong: "흑석동", col: 3, row: 3 },
  { gu: "서초구", dong: "반포동", col: 4, row: 3 },
  { gu: "강남구", dong: "역삼동", col: 5, row: 3 },
  { gu: "송파구", dong: "잠실동", col: 6, row: 3 },
  { gu: "강동구", dong: "천호동", col: 7, row: 3 },
  { gu: "구로구", dong: "신도림동", col: 1, row: 4 },
  { gu: "금천구", dong: "가산동", col: 2, row: 4 },
  { gu: "관악구", dong: "봉천동", col: 3, row: 4 },
];

const PAD = 24;
const PITCH = 62;
const TILE = 54;
const RIVER_GAP = 34;
const VIEW_W = PAD * 2 + PITCH * 8 - (PITCH - TILE);
const VIEW_H = PAD * 2 + PITCH * 5 - (PITCH - TILE) + RIVER_GAP;
const LENS = 156;
const ZOOM = 2.1;

function tileOrigin(d: District) {
  const x = PAD + d.col * PITCH;
  const y = PAD + d.row * PITCH + (d.row >= 3 ? RIVER_GAP : 0);
  return { x, y };
}

function tileCenter(d: District) {
  const { x, y } = tileOrigin(d);
  return { x: x + TILE / 2, y: y + TILE / 2 };
}

const riverY = PAD + PITCH * 3 - (PITCH - TILE) / 2 + RIVER_GAP / 2 - 4;
const RIVER_PATH = `M0 ${riverY + 8} C ${VIEW_W * 0.18} ${riverY - 14}, ${
  VIEW_W * 0.32
} ${riverY + 22}, ${VIEW_W * 0.5} ${riverY + 2} S ${VIEW_W * 0.8} ${
  riverY - 10
}, ${VIEW_W} ${riverY + 6}`;

function MapArt({
  activeGu,
  pinnedGu,
  detailed,
}: {
  activeGu: string | null;
  pinnedGu: string;
  detailed?: boolean;
}) {
  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="block h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <pattern id={detailed ? "dots-d" : "dots"} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="#E6E2DC" />
        </pattern>
      </defs>
      <rect width={VIEW_W} height={VIEW_H} fill="#FFFFFF" />
      <rect width={VIEW_W} height={VIEW_H} fill={`url(#${detailed ? "dots-d" : "dots"})`} />
      <path
        d={RIVER_PATH}
        fill="none"
        stroke="#DCE8EC"
        strokeWidth={RIVER_GAP - 6}
        strokeLinecap="round"
      />
      <path
        d={RIVER_PATH}
        fill="none"
        stroke="#C9DBE1"
        strokeWidth={1}
        strokeDasharray="3 5"
      />
      {DISTRICTS.map((d) => {
        const { x, y } = tileOrigin(d);
        const isActive = d.gu === activeGu;
        const isPinned = d.gu === pinnedGu;
        const fill = isActive
          ? "#143D2B"
          : isPinned
            ? "#2D6A4F"
            : "#F3EFEA";
        const textFill = isActive || isPinned ? "#FAF8F5" : "#52525B";
        return (
          <g key={d.gu}>
            <rect
              x={x}
              y={y}
              width={TILE}
              height={TILE}
              rx={12}
              fill={fill}
              stroke={isActive || isPinned ? "transparent" : "#E6E2DC"}
              strokeWidth={1}
              style={{ transition: "fill 200ms ease" }}
            />
            <text
              x={x + TILE / 2}
              y={y + TILE / 2 + (detailed ? -3 : 4)}
              textAnchor="middle"
              fontSize={detailed ? 9.5 : 10.5}
              fontWeight={600}
              fill={textFill}
              style={{ fontFamily: "inherit", letterSpacing: "-0.02em" }}
            >
              {d.gu.replace(/구$/, "")}
            </text>
            {detailed && (
              <text
                x={x + TILE / 2}
                y={y + TILE / 2 + 10}
                textAnchor="middle"
                fontSize={7}
                fill={isActive || isPinned ? "#CFE3D7" : "#A1A1AA"}
                style={{ fontFamily: "inherit" }}
              >
                {d.dong}
              </text>
            )}
          </g>
        );
      })}
      <text
        x={VIEW_W - PAD}
        y={riverY + 26}
        textAnchor="end"
        fontSize={9}
        fill="#8AA9B3"
        style={{ fontFamily: "inherit", letterSpacing: "0.08em" }}
      >
        HAN RIVER
      </text>
    </svg>
  );
}

export function SeoulMagnifierMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [hoverGu, setHoverGu] = useState<string | null>(null);
  const [pinnedGu, setPinnedGu] = useState("성동구");
  const [isPointerInside, setIsPointerInside] = useState(false);

  const pinned = useMemo(
    () => DISTRICTS.find((d) => d.gu === pinnedGu)!,
    [pinnedGu],
  );
  const active = DISTRICTS.find((d) => d.gu === hoverGu) ?? pinned;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 420, damping: 38, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 420, damping: 38, mass: 0.6 });

  const lensLeft = useTransform(x, (v) => v - LENS / 2);
  const lensTop = useTransform(y, (v) => v - LENS / 2);
  const innerLeft = useTransform(x, (v) => -v * ZOOM + LENS / 2);
  const innerTop = useTransform(y, (v) => -v * ZOOM + LENS / 2);

  const measure = useCallback(() => {
    const el = containerRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    if (rect.width !== size.w || rect.height !== size.h) {
      setSize({ w: rect.width, h: rect.height });
    }
    return rect;
  }, [size.h, size.w]);

  const moveToDistrict = useCallback(
    (d: District, immediate = false) => {
      const rect = measure();
      if (!rect) return;
      const c = tileCenter(d);
      const px = (c.x / VIEW_W) * rect.width;
      const py = (c.y / VIEW_H) * rect.height;
      rawX.set(px);
      rawY.set(py);
      if (immediate) {
        x.jump(px);
        y.jump(py);
      }
    },
    [measure, rawX, rawY, x, y],
  );

  const districtAt = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const vx = ((clientX - rect.left) / rect.width) * VIEW_W;
    const vy = ((clientY - rect.top) / rect.height) * VIEW_H;
    let best: District | null = null;
    let bestDist = Infinity;
    for (const d of DISTRICTS) {
      const c = tileCenter(d);
      const dist = Math.hypot(c.x - vx, c.y - vy);
      if (dist < bestDist) {
        bestDist = dist;
        best = d;
      }
    }
    return bestDist < PITCH * 0.75 ? best : null;
  };

  const handleRef = (node: HTMLDivElement | null) => {
    containerRef.current = node;
    if (node && size.w === 0) {
      const rect = node.getBoundingClientRect();
      setSize({ w: rect.width, h: rect.height });
      const c = tileCenter(pinned);
      const px = (c.x / VIEW_W) * rect.width;
      const py = (c.y / VIEW_H) * rect.height;
      rawX.set(px);
      rawY.set(py);
      x.jump(px);
      y.jump(py);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = measure();
    if (!rect) return;
    setIsPointerInside(true);
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
    setHoverGu(districtAt(e.clientX, e.clientY)?.gu ?? null);
  };

  const handlePointerLeave = () => {
    setIsPointerInside(false);
    setHoverGu(null);
    moveToDistrict(pinned);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const d = districtAt(e.clientX, e.clientY);
    if (d) setPinnedGu(d.gu);
  };

  return (
    <div className="rounded-[28px] border border-[#E6E2DC] bg-[#F3EFEA]/60 p-2.5 shadow-[0_1px_0_rgba(24,24,27,0.02),0_24px_48px_-32px_rgba(20,61,43,0.25)]">
      <div className="overflow-hidden rounded-[20px] border border-[#E6E2DC] bg-white">
        <div className="flex items-center justify-between border-b border-[#E6E2DC] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#2D6A4F]" aria-hidden="true" />
            <p className="text-[13px] font-medium text-[#18181B]">
              서울 동네 탐색
            </p>
          </div>
          <p className="flex items-center gap-1 text-xs text-[#52525B]">
            <MousePointerClick className="size-3.5" strokeWidth={1.75} />
            올려보고, 클릭해 고정하기
          </p>
        </div>

        <div
          ref={handleRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleClick}
          className="relative cursor-none touch-none select-none"
          style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}
          role="img"
          aria-label={`서울 25개 자치구 도식 지도. 현재 선택된 동네: ${pinned.gu} ${pinned.dong}`}
        >
          <MapArt activeGu={hoverGu} pinnedGu={pinnedGu} />

          {size.w > 0 && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute overflow-hidden rounded-full border border-[#143D2B]/15 bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.7),0_18px_40px_-12px_rgba(20,61,43,0.45)]"
              style={{
                width: LENS,
                height: LENS,
                left: lensLeft,
                top: lensTop,
              }}
            >
              <motion.div
                className="absolute"
                style={{
                  width: size.w * ZOOM,
                  height: size.h * ZOOM,
                  left: innerLeft,
                  top: innerTop,
                }}
              >
                <MapArt activeGu={hoverGu} pinnedGu={pinnedGu} detailed />
              </motion.div>
              <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#143D2B]/10" />
              <div className="absolute inset-x-0 bottom-4 flex justify-center">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={active.gu}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="rounded-full border border-[#E6E2DC] bg-white/95 px-2.5 py-1 text-[11px] font-semibold tracking-tight whitespace-nowrap text-[#143D2B] shadow-sm backdrop-blur"
                  >
                    {active.gu} {active.dong}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E2DC] px-4 py-3">
          <div className="flex items-center gap-2 text-[13px]">
            <Pin className="size-3.5 text-[#2D6A4F]" strokeWidth={1.75} />
            <span className="text-[#52525B]">선택한 후보</span>
            <span className="font-semibold tracking-tight text-[#18181B]" aria-live="polite">
              {pinned.gu} {pinned.dong}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="추천 후보 동네 빠른 선택">
            {["마포구", "성동구", "영등포구"].map((gu) => (
              <button
                key={gu}
                type="button"
                onClick={() => {
                  setPinnedGu(gu);
                  if (!isPointerInside) {
                    moveToDistrict(DISTRICTS.find((d) => d.gu === gu)!);
                  }
                }}
                aria-pressed={pinnedGu === gu}
                className="rounded-full border border-[#E6E2DC] px-2.5 py-1 text-xs text-[#52525B] transition-colors hover:bg-[#F3EFEA] aria-pressed:border-[#2D6A4F]/30 aria-pressed:bg-[#E8EFE9] aria-pressed:text-[#143D2B]"
              >
                {gu}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
