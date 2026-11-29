import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  variant?: "full" | "mark" | "official-white";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({ variant = "full", className, priority }: BrandLogoProps) {
  if (variant === "mark") {
    return (
      <Image
        src="/brand/wellness-tech-mark.svg"
        alt="Wellness Tech"
        width={56}
        height={52}
        className={cn("h-9 w-auto", className)}
        priority={priority}
      />
    );
  }

  if (variant === "official-white") {
    return (
      <Image
        src="/brand/wellness-tech-logo-white.svg"
        alt="Wellness Tech Distribution"
        width={216}
        height={61}
        className={cn("h-10 w-auto sm:h-12", className)}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src="/brand/wellness-tech-logo-atelier.svg"
      alt="Wellness Tech"
      width={240}
      height={68}
      className={cn("h-10 w-auto sm:h-12", className)}
      priority={priority}
    />
  );
}
