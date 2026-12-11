"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils/text";
import { iconButtonClass } from "./primitives";

/**
 * Accessible modal built on the native <dialog> element: focus is trapped,
 * Esc closes it and focus returns to the trigger.
 */
export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  size?: "md" | "lg" | "xl";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={cn(
        "m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-1.5rem)] rounded-2xl sm:w-[calc(100%-2rem)] border border-border bg-surface p-0 text-fg shadow-2xl",
        size === "md" && "max-w-lg",
        size === "lg" && "max-w-2xl",
        size === "xl" && "max-w-5xl",
      )}
    >
      {open ? (
        <div className="flex max-h-[min(85dvh,calc(100dvh-2rem))] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-border px-4 py-3.5 sm:px-5 sm:py-4">
            <div>
              <h2 id={titleId} className="text-base font-semibold">
                {title}
              </h2>
              {description ? <p className="mt-0.5 text-[13px] text-fg-3">{description}</p> : null}
            </div>
            <button
              type="button"
              onClick={onClose}
              className={iconButtonClass("neutral", "-mt-1 -mr-1")}
              aria-label="Fechar"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">{children}</div>
        </div>
      ) : null}
    </dialog>
  );
}
