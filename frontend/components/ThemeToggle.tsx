"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="drainsense_theme"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={`h-9 w-9 border-[#C6D8D5] bg-[#FBFDFC] text-[#12262A] hover:bg-[#EAF2F0] dark:border-[#1E353A] dark:bg-[#0F1E22] dark:text-[#E6F1EF] dark:hover:bg-[#162B30] ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[#5EEAD4]" strokeWidth={1.85} aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[#115E59]" strokeWidth={1.85} aria-hidden="true" />
      )}
    </Button>
  );
}
