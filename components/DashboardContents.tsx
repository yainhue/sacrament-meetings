"use server";

import { auth } from "@/auth";

export async function DashboardContent() {
  const session = await auth();

  return (
    <div className="mt-15 flex flex-col items-center">
      <h1 className="">Admin dashboard</h1>
      <h2 className="text-gray-800">Welcome, {session?.user?.name}</h2>
    </div>
  );
}
