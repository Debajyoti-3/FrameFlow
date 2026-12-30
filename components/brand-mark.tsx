import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  size = "default",
}: {
  className?: string;
  size?: "sm" | "default";
}) {
  const iconSize = size === "sm" ? "h-5 w-5" : "h-6 w-6";
  const textSize = size === "sm" ? "text-[15px]" : "text-[17px]";

  return (
    <span className={cn("inline-flex items-center gap-2 select-none", className)}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(iconSize, "shrink-0")}
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="5"
          className="fill-foreground"
        />
        <path
          d="M7.5 16.5V7.5H16.5"
          className="stroke-background"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 12H13.5"
          stroke="#6558F5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="15.5" cy="15.5" r="2" fill="#6558F5" />
      </svg>
      <span
        className={cn(
          "font-sans font-semibold tracking-tight text-foreground",
          textSize
        )}
      >
        FrameFlow
      </span>
    </span>
  );
}
