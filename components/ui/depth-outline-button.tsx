"use client";

import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

export type DepthOutlineButtonSize = "sm" | "md" | "lg";
export type DepthOutlineButtonVariant = "outline" | "primary";

export type DepthOutlineButtonProps = Readonly<
  {
    children: ReactNode;
    size?: DepthOutlineButtonSize;
    variant?: DepthOutlineButtonVariant;
    asChild?: boolean;
  } & ComponentPropsWithoutRef<"button">
>;

const SIZE: Record<DepthOutlineButtonSize, string> = {
  sm: "h-9 gap-1.5 rounded-lg px-3.5 text-xs tracking-wide",
  md: "h-10 gap-2 rounded-xl px-4 text-sm tracking-wide",
  lg: "h-12 gap-2 rounded-xl px-5 text-sm tracking-wide",
};

// Resting: dual-edge (hairline + float) with a soft top lip — not a flat border.
const REST =
  "shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_1px_1px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.05),0_12px_28px_rgba(0,0,0,0.05),inset_0_1px_1px_rgba(255,255,255,0.75),inset_0_-1px_2px_rgba(0,0,0,0.04)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.4),0_6px_16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_2px_rgba(0,0,0,0.5)]";

const HOVER =
  "hover:bg-neutral-50 hover:text-neutral-950 hover:shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_2px_4px_rgba(0,0,0,0.05),0_8px_16px_rgba(0,0,0,0.07),0_20px_40px_rgba(0,0,0,0.06),inset_0_1px_1px_rgba(255,255,255,0.8),inset_0_-1px_2px_rgba(0,0,0,0.05)] dark:hover:bg-zinc-800 dark:hover:text-white dark:hover:shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_4px_12px_rgba(0,0,0,0.5),0_12px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_2px_rgba(0,0,0,0.5)]";

const PRESSED =
  "active:bg-neutral-100 active:shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04),inset_0_2px_4px_rgba(0,0,0,0.08),inset_0_1px_0_rgba(255,255,255,0.6)] dark:active:bg-zinc-800/80 dark:active:shadow-[0_0_0_1px_rgba(255,255,255,0.12),inset_0_2px_4px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.04)]";

const PRIMARY =
  "bg-foreground text-background hover:bg-foreground/90 hover:text-background active:bg-foreground/85 shadow-[0_1px_2px_rgba(0,0,0,0.12),0_6px_16px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_2px_rgba(0,0,0,0.2)] hover:shadow-[0_2px_4px_rgba(0,0,0,0.14),0_10px_24px_rgba(0,0,0,0.16),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_2px_rgba(0,0,0,0.2)] active:shadow-[0_1px_2px_rgba(0,0,0,0.12),inset_0_2px_4px_rgba(0,0,0,0.25)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_6px_16px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_2px_rgba(0,0,0,0.15)]";

export function depthOutlineButtonClasses(
  size: DepthOutlineButtonSize = "md",
  className?: string,
  variant: DepthOutlineButtonVariant = "outline",
) {
  return cn(
    "inline-flex cursor-pointer items-center justify-center font-sans font-semibold outline-none select-none",
    "transition-[background-color,box-shadow,color,transform] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none",
    "active:translate-y-px motion-reduce:active:translate-y-0",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-zinc-100",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40",
    variant === "primary"
      ? PRIMARY
      : cn("bg-white text-neutral-800 dark:bg-zinc-900 dark:text-zinc-100", REST, HOVER, PRESSED),
    SIZE[size],
    className,
  );
}

// DepthOutlineButton — outlined CTA with layered float depth; pass any children or use asChild with Link/a.
export const DepthOutlineButton = forwardRef<
  HTMLButtonElement,
  DepthOutlineButtonProps
>(
  (
    {
      className,
      children,
      size = "md",
      variant = "outline",
      type = "button",
      disabled,
      asChild = false,
      ...props
    },
    ref,
  ) => {
    const mergedClassName = depthOutlineButtonClasses(size, className, variant);

    if (asChild && isValidElement(children)) {
      const child = children as ReactElement<{ className?: string }>;
      return cloneElement(child, {
        ...props,
        "data-slot": "depth-outline-button",
        "data-size": size,
        className: cn(mergedClassName, child.props.className),
      } as Record<string, unknown>);
    }

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        data-slot="depth-outline-button"
        data-size={size}
        className={mergedClassName}
        {...props}
      >
        {children}
      </button>
    );
  },
);

DepthOutlineButton.displayName = "DepthOutlineButton";
