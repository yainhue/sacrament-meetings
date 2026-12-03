import MeetingDetail from "@/components/MeetingDetail";
import Loading from "@/app/(public)/meetings/loading";
import { Suspense } from "react";
import { auth } from "@/auth";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meeting details",
};

// disable instant loading because this page cannot be instant, it depends on dynamic data fetching
export const instant = false;

export default async function Meeting({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await auth();

  // if role is not found, set the default role as "user"
  return (
    <div className="flex flex-col justify-center mt-15">
      <Suspense fallback={<Loading />}>
        <MeetingDetail id={Number(id)} role={session?.user.role ?? "user"} />
      </Suspense>
    </div>
  );
}
