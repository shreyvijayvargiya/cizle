import { cn } from "@/lib/utils";

/** A plain wordmark. The letters follow the ink colour, so light is black and dark is white. */
export function Logo({ className }: { className?: string; mark?: boolean }) {
	return <span className={cn("inline-flex items-baseline text-[17px] font-semibold tracking-[-0.06em] text-foreground", className)}>cizle</span>;
}
