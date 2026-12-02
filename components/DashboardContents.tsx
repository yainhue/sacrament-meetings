"use server";

import { auth } from "@/auth";
import Link from "next/link";

export async function DashboardContent() {
  const session = await auth();

  return (
    <div className="mt-15 flex flex-col items-center">
      <h1>Admin dashboard</h1>
      <h2 className="text-gray-800">Welcome, {session?.user?.name}</h2>
      <div className="border-t border-gray-400 mt-5 flex justify-between gap-5">
        <Link className="primary-button " href={"/meetings/new"}>
          + Add Meeting
        </Link>
        <Link className="primary-button " href={"/meetings"}>
          ► Manage meetings
        </Link>
      </div>
    </div>
  );
}
