"use client";

import { Button } from "@/app/admin/components/ui/button";
import { useTheme } from "@/app/admin/context/theme-context";
import { MoonIcon, SunIcon } from "@/app/admin/icons";

export default function ThemeToggler() {
  const { toggleTheme } = useTheme();

  return (
    <Button onClick={toggleTheme} className="size-14 rounded-full">
      <MoonIcon className="block dark:hidden" />
      <SunIcon className="hidden dark:block" />
    </Button>
  );
}
