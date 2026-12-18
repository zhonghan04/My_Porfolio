"use client";

import { useTransition } from "react";
import { toggleStatus, toggleFeatured } from "../actions";

interface Props {
  id: string;
  field: "status" | "featured";
  value: string;
  label: string;
  activeColor: string;
  activeBg: string;
}

export function ToggleButton({ id, field, value, label, activeColor, activeBg }: Props) {
  const [isPending, startTransition] = useTransition();

  const isActive = field === "status" ? value === "published" : value === "true";

  function handleClick() {
    startTransition(async () => {
      if (field === "status") {
        await toggleStatus(id, value);
      } else {
        await toggleFeatured(id, value === "true");
      }
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="px-2 py-0.5 rounded-full text-xs transition-colors disabled:opacity-50 cursor-pointer"
      style={{
        background: isActive ? activeBg : "rgba(100,100,100,0.2)",
        color: isActive ? activeColor : "var(--muted)",
        border: "none",
      }}
    >
      {isPending ? "…" : label}
    </button>
  );
}
