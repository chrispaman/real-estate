"use client";

import { ThemeProvider } from "next-themes";
import { ReactNode } from "react";
import { SmoothScrollProvider } from "./providers/SmoothScrollProvider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <SmoothScrollProvider>
        {children}
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}