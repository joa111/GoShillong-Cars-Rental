"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

export type RetryButtonProps = {
  label?: string;
  className?: string;
};

/**
 * Client refresh trigger for inline server-error recovery states.
 */
export function RetryButton({
  label = "Try again",
  className = "",
}: RetryButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() => startTransition(() => router.refresh())}
      className={`inline-flex min-h-12 w-full items-center justify-center rounded-button border border-ink bg-paper px-5 py-3 text-14 font-medium leading-none text-ink transition-colors duration-200 ease-sheet hover:bg-ink hover:text-paper active:border-pine active:bg-pine active:text-paper disabled:opacity-60 sm:w-auto ${className}`.trim()}
    >
      {isPending ? "Retrying…" : label}
    </button>
  );
}
