import { DashboardContent } from "@/components/DashboardContents";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
};

export default function dashboardPage() {
  return (
    <div>
      <Suspense fallback="Loading dashboard contets...">
        <DashboardContent></DashboardContent>
      </Suspense>
    </div>
  );
}
