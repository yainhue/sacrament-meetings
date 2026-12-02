import { DashboardContent } from "@/components/DashboardContents";
import { Suspense } from "react";

export default function dashboardPage() {
  return (
    <div>
      <Suspense fallback="Loading dashboard contets...">
        <DashboardContent></DashboardContent>
      </Suspense>
    </div>
  );
}
