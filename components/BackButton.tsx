import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface BackButtonProps {
  href?: string;
  label?: string;
}

export function BackButton({
  href = "/#work",
  label = "Back to selected work",
}: BackButtonProps) {
  return (
    <Link
      href={href}
      className="inline-flex w-fit items-center gap-2 text-[15px] font-semibold leading-[20px] text-accent-ink transition-colors duration-150 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </Link>
  );
}
