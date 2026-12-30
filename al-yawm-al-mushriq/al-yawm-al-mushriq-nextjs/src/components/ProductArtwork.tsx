"use client";

import React from "react";
import type { Product } from "@/data/catalog";

export default function ProductArtwork({ kind }: { kind: Product["kind"] }) {
  switch (kind) {
    case "colors":
      return (
        <svg width="116" height="116" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="20" y="20" width="80" height="80" rx="14" fill="#D92D20" />
          <rect x="28" y="33" width="64" height="54" rx="8" fill="#FEF3C7" />
          <rect x="34" y="41" width="6.5" height="38" rx="3" fill="#E11D48" />
          <rect x="43" y="41" width="6.5" height="38" rx="3" fill="#F59E0B" />
          <rect x="52" y="41" width="6.5" height="38" rx="3" fill="#10B981" />
          <rect x="61" y="41" width="6.5" height="38" rx="3" fill="#2563EB" />
          <rect x="70" y="41" width="6.5" height="38" rx="3" fill="#7C3AED" />
          <rect x="79" y="41" width="6.5" height="38" rx="3" fill="#EC4899" />
        </svg>
      );
    case "bag":
      return (
        <svg width="116" height="116" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="30" y="27" width="60" height="72" rx="18" fill="#132A4A" />
          <rect x="44" y="16" width="32" height="16" rx="8" fill="#334155" />
          <rect x="38" y="58" width="44" height="28" rx="9" fill="#1D3E6B" />
          <rect x="48" y="67" width="24" height="6" rx="3" fill="#F5C451" />
        </svg>
      );
    case "pens":
      return (
        <svg width="116" height="116" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <g stroke="#132A4A" strokeWidth="5" strokeLinecap="round">
            <line x1="34" y1="92" x2="34" y2="28" />
            <line x1="47" y1="92" x2="47" y2="28" />
            <line x1="60" y1="92" x2="60" y2="28" />
            <line x1="73" y1="92" x2="73" y2="28" />
            <line x1="86" y1="92" x2="86" y2="28" />
          </g>
          <rect x="24" y="88" width="72" height="10" rx="4" fill="#D49B35" />
        </svg>
      );
    case "notebooks":
      return (
        <svg width="116" height="116" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="24" y="22" width="44" height="68" rx="7" fill="#F5C451" />
          <rect x="39" y="27" width="44" height="68" rx="7" fill="#10B981" />
          <rect x="54" y="32" width="44" height="68" rx="7" fill="#2563EB" />
        </svg>
      );
    case "paper":
      return (
        <svg width="116" height="116" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="25" y="18" width="70" height="84" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="3" />
          <circle cx="60" cy="60" r="22" fill="#0284C7" />
          <text x="60" y="67" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
            hp
          </text>
        </svg>
      );
    default:
      return (
        <svg width="116" height="116" viewBox="0 0 120 120" fill="none" aria-hidden="true">
          <rect x="23" y="20" width="74" height="82" rx="10" fill="#132A4A" />
          <rect x="34" y="32" width="52" height="56" rx="5" fill="#FDE68A" />
          <circle cx="60" cy="60" r="14" fill="#D49B35" />
        </svg>
      );
  }
}
