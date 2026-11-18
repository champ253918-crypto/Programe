import { LogoMark } from "@/app/admin/components/ui/logo";
import { cn } from "@/app/admin/lib/utils";
import Link from "next/link";

export function AuthBrand({ className }: { className?: string }) {
  return (
    <Link
      href="/dashboard"
      aria-label="DropX Admin dashboard"
      className={cn("inline-flex", className)}
    >
      <LogoMark />
    </Link>
  );
}
