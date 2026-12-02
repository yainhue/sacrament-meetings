"use server";

import { auth } from "@/auth";
import { SignOutButton } from "@/components/sign-out-button";

export async function DashboardContent() {
  const session = await auth();
  console.log(`BIENVENIDO PERROSKI, ${session?.user?.name}!`);
  console.log(`atension: ${session?.user?.email}!`);

  return (
    <div className="mt-15 flex flex-col items-center">
      <h1 className="">Owner's dashboard</h1>
      <h2 className="text-gray-800">Welcome, {session?.user?.name}</h2>
      <SignOutButton></SignOutButton>
    </div>
  );
}
