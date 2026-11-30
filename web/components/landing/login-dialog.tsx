"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, ChevronRight, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "./brand-logo";
import { KakaoIcon } from "./kakao-icon";

type MailStatus = "idle" | "sending" | "sent" | "error";

const TERMS = [
  { id: "service", label: "서비스 이용약관 동의", required: true },
  { id: "privacy", label: "개인정보 수집·이용 동의", required: true },
  { id: "location", label: "위치기반 서비스 이용 동의", required: true },
  { id: "marketing", label: "맞춤 동네 소식 수신 동의", required: false },
] as const;

type TermId = (typeof TERMS)[number]["id"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<MailStatus>("idle");
  const [agreed, setAgreed] = useState<Record<TermId, boolean>>({
    service: false,
    privacy: false,
    location: false,
    marketing: false,
  });

  const allChecked = TERMS.every((t) => agreed[t.id]);
  const requiredChecked = TERMS.filter((t) => t.required).every((t) => agreed[t.id]);

  const toggleAll = (checked: boolean) =>
    setAgreed({ service: checked, privacy: checked, location: checked, marketing: checked });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!requiredChecked) return;
    if (!EMAIL_RE.test(email.trim())) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 900);
  };

  const handleOpenChange = (next: boolean) => {
    onOpenChange(next);
    if (!next) {
      setStatus("idle");
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="gap-0 rounded-2xl border border-[#E6E2DC] bg-white p-0 ring-0 sm:max-w-[400px]">
        <DialogHeader className="items-center gap-3 px-6 pt-8 pb-6 text-center">
          <BrandLogo />
          <DialogTitle className="text-xl font-semibold tracking-tight text-[#18181B]">
            3초 만에 시작하기
          </DialogTitle>
          <DialogDescription className="text-sm text-[#52525B]">
            로그인하면 내 조건 기준으로 후보 동네를 저장하고 비교할 수 있어요.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-5 px-6 pb-6">
          <Button
            disabled={!requiredChecked}
            className="h-12 w-full rounded-xl bg-[#FEE500] text-[15px] font-semibold text-[#191919] hover:bg-[#F5DC00] disabled:opacity-40"
          >
            <KakaoIcon className="size-[18px]" />
            카카오톡으로 시작하기
          </Button>

          <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
            <span className="h-px flex-1 bg-[#E6E2DC]" />
            또는
            <span className="h-px flex-1 bg-[#E6E2DC]" />
          </div>

          {status === "sent" ? (
            <div
              role="status"
              className="flex flex-col items-center gap-2 rounded-xl border border-[#2D6A4F]/20 bg-[#E8EFE9] px-4 py-5 text-center"
            >
              <CheckCircle2 className="size-6 text-[#2D6A4F]" strokeWidth={1.75} />
              <p className="text-sm font-semibold text-[#143D2B]">
                로그인 링크를 보냈어요
              </p>
              <p className="text-xs leading-relaxed text-[#2D6A4F]">
                <span className="font-medium">{email}</span> 메일함에서 링크를
                눌러 로그인을 완료해 주세요.
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-1 text-xs font-medium text-[#143D2B] underline underline-offset-4"
              >
                다른 이메일로 다시 받기
              </button>
            </div>
          ) : (
            <form onSubmit={handleSend} noValidate className="flex flex-col gap-2">
              <Label htmlFor="login-email" className="text-[13px] text-[#18181B]">
                이메일로 로그인 링크 받기
              </Label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#A1A1AA]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <Input
                    id="login-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    aria-invalid={status === "error"}
                    aria-describedby={status === "error" ? "login-email-error" : undefined}
                    className="h-11 rounded-xl border-[#E6E2DC] bg-white pl-9 text-sm"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={!requiredChecked || status === "sending"}
                  className="h-11 rounded-xl bg-[#143D2B] px-4 text-[#FAF8F5] hover:bg-[#0E2C1F]"
                >
                  {status === "sending" ? (
                    <Loader2 className="animate-spin" strokeWidth={1.75} />
                  ) : null}
                  {status === "sending" ? "발송 중" : "링크 받기"}
                </Button>
              </div>
              {status === "error" && (
                <p
                  id="login-email-error"
                  role="alert"
                  className="flex items-center gap-1.5 text-xs text-[#B91C1C]"
                >
                  <AlertCircle className="size-3.5" strokeWidth={1.75} />
                  올바른 이메일 주소를 입력해 주세요.
                </p>
              )}
            </form>
          )}
        </div>

        <fieldset className="rounded-b-2xl border-t border-[#E6E2DC] bg-[#FAF8F5] px-6 py-5">
          <legend className="sr-only">약관 동의</legend>
          <Label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#18181B]">
            <Checkbox
              checked={allChecked}
              onCheckedChange={(v) => toggleAll(Boolean(v))}
            />
            약관 전체 동의
          </Label>
          <ul className="mt-3 flex flex-col gap-2.5 border-t border-[#E6E2DC] pt-3">
            {TERMS.map((t) => (
              <li key={t.id} className="flex items-center justify-between gap-2">
                <Label className="flex cursor-pointer items-center gap-2.5 text-[13px] font-normal text-[#52525B]">
                  <Checkbox
                    checked={agreed[t.id]}
                    onCheckedChange={(v) =>
                      setAgreed((prev) => ({ ...prev, [t.id]: Boolean(v) }))
                    }
                  />
                  <span>
                    <span className={t.required ? "text-[#143D2B]" : "text-[#A1A1AA]"}>
                      {t.required ? "(필수)" : "(선택)"}
                    </span>{" "}
                    {t.label}
                  </span>
                </Label>
                <a
                  href="#"
                  aria-label={`${t.label} 전문 보기`}
                  className="text-[#A1A1AA] transition-colors hover:text-[#52525B]"
                >
                  <ChevronRight className="size-4" strokeWidth={1.75} />
                </a>
              </li>
            ))}
          </ul>
          {!requiredChecked && (
            <p className="mt-3 text-xs text-[#A1A1AA]">
              필수 약관에 동의하면 로그인 버튼이 활성화돼요.
            </p>
          )}
        </fieldset>
      </DialogContent>
    </Dialog>
  );
}
