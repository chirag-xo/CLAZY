import React from "react";
import { cn } from "@/lib/utils";

interface AvailabilityBadgeProps {
  label: "Available" | "Filling Fast" | "Sold Out";
  className?: string;
}

export function AvailabilityBadge({ label, className }: AvailabilityBadgeProps) {
  const styles = {
    Available: "bg-sage-green/20 text-[#405638] border-sage-green/40",
    "Filling Fast": "bg-butter-yellow/40 text-[#7A610A] border-butter-yellow/60 font-semibold animate-pulse",
    "Sold Out": "bg-[#FADBD8] text-[#922B21] border-[#F1948A]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors",
        styles[label],
        className
      )}
    >
      {label}
    </span>
  );
}
