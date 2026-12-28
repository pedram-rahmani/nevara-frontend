import Image from "next/image";
import { cn } from "@/lib/utils/cn";

interface BrandLogoProps {
  inverse?: boolean;
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  inverse = false,
  priority = false,
  className,
}: BrandLogoProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2",
        inverse ? "text-on-inverse" : "text-content",
        className,
      )}
    >
      <Image
        src="/nevara-mark.png"
        alt=""
        width={295}
        height={234}
        priority={priority}
        className="h-9 w-auto object-contain"
      />
      <span className="text-xl font-black tracking-tight">NEVARA</span>
    </span>
  );
}
