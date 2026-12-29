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
      className={`h-9 w-9 border-[#DFDAD0] bg-[#FCFBF8] text-[#181C1E] hover:bg-[#EDE9E0] dark:border-[#272E33] dark:bg-[#171C1F] dark:text-[#F0EDE6] dark:hover:bg-[#20272B] ${className}`}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[#D97706]" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[#134E5E]" strokeWidth={1.75} aria-hidden="true" />
      )}
    </Button>
  );
}
