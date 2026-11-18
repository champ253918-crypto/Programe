import type { Metadata } from "next";
import { DashboardContent } from "./_components/dashboard-content";
import { Middleware } from "../middleware/middleware";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  Middleware
  return <DashboardContent />;
}
