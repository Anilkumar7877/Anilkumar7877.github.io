"use client";

import React from "react";
import { getTechIcon } from "@/data/techIcons";

export interface TechChipProps {
  name: string;
  variant?: "default" | "small";
  href?: string;
  className?: string;
}

export function TechChip({
  name,
  variant = "default",
  href,
  className = "",
}: TechChipProps) {
  const iconConfig = getTechIcon(name);
  const IconComponent = iconConfig.icon;
  const isSmall = variant === "small";

  const iconSize = isSmall ? 16 : 18;

  // Base chip classes conforming strictly to user specification
  const chipClasses = [
    "inline-flex items-center",
    isSmall
      ? "gap-1.5 rounded-[8px] px-2.5 py-1 text-[13px]"
      : "gap-2 rounded-[10px] px-3 py-1.5 text-[14px]",
    "bg-[#1c1c1e] border border-[#2e2e32] shadow-none",
    "text-white font-semibold font-sans leading-none",
    "hover:border-[#4a4a50] hover:bg-[#232326] hover:-translate-y-[1px]",
    "transition-all duration-150 select-none",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const chipContent = (
    <>
      <span
        className="inline-flex items-center justify-center shrink-0 rounded-[3px] overflow-hidden"
        style={{ width: iconSize, height: iconSize }}
        aria-hidden="true"
      >
        <IconComponent
          size={iconSize}
          style={{ color: iconConfig.color }}
          aria-hidden="true"
        />
      </span>
      <span>{name}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={chipClasses}
      >
        {chipContent}
      </a>
    );
  }

  return <span className={chipClasses}>{chipContent}</span>;
}
