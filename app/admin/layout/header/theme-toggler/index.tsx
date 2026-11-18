"use client";

import { Button } from "@/app/admin/components/ui/button";
import { useTheme } from "@/app/admin/context/theme-context";
import { MoonIcon, SunIcon } from "@/app/admin/icons";

export default function ThemeToggleButton() {
  const { toggleTheme, theme } = useTheme();

  return (
    <Button
      variant="outline"
      size="icon-lg"
      className="relative"
      aria-label="Toggle notifications"
      onClick={toggleTheme}
    >
      {theme === "dark" ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}
