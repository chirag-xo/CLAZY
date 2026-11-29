import React from "react";
import { cn } from "@/lib/utils";

interface AvailabilityBadgeProps {
  label: "Available" | "Filling Fast" | "Sold Out";
  className?: string;
}

export function AvailabilityBadge({ label, className }: AvailabilityBadgeProps) {
  const styles = {
    Available: "bg-[#DDF0E4] text-[#2D6643] border border-[#B9E0C9]/70",
    "Filling Fast": "bg-[#FFF1CC] text-[#7A5A1E] border border-[#FED57D] animate-pulse",
    "Sold Out": "bg-[#FCE0EA] text-[#9A3E62] border border-[#F7A8C2]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-extrabold tracking-wide transition-colors shadow-2xs",
        styles[label],
        className
      )}
    >
      {label}
    </span>
  );
}
