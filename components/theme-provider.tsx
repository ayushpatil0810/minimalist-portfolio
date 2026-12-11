"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// next-themes@0.4.6 renders its FOUC-prevention <script> inside a Client Component,
// which triggers a harmless React 19 dev-only console error during client renders/HMR.
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  const globalWindow = window as Window & {
    __nextThemesScriptFilterPatched?: boolean;
  };
  if (!globalWindow.__nextThemesScriptFilterPatched) {
    globalWindow.__nextThemesScriptFilterPatched = true;
    const origError = console.error;
    console.error = (...args: unknown[]) => {
      if (
        typeof args[0] === "string" &&
        args[0].includes("Encountered a script tag while rendering React component")
      ) {
        return;
      }
      origError.apply(console, args);
    };
  }
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
