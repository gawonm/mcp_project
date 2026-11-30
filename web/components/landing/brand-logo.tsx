export function BrandLogo() {
  return (
    <span className="flex items-center gap-2">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="28" height="28" rx="8" fill="#143D2B" />
        <path
          d="M7.5 14.5 14 9l6.5 5.5V20a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-5.5Z"
          fill="none"
          stroke="#FAF8F5"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M12 21v-3.5a2 2 0 0 1 4 0V21"
          fill="none"
          stroke="#8FC1A6"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[17px] font-semibold tracking-tight text-[#18181B]">
        이사갈말
      </span>
    </span>
  );
}
