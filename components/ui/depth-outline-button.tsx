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
import {
  depthOutlineButtonClasses,
  type DepthOutlineButtonSize,
  type DepthOutlineButtonVariant,
} from "@/lib/button-classes";

export {
  depthOutlineButtonClasses,
  type DepthOutlineButtonSize,
  type DepthOutlineButtonVariant,
};

export type DepthOutlineButtonProps = Readonly<
  {
    children: ReactNode;
    size?: DepthOutlineButtonSize;
    variant?: DepthOutlineButtonVariant;
    asChild?: boolean;
  } & ComponentPropsWithoutRef<"button">
>;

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
