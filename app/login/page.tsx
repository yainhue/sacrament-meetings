// app/login/page.tsx
import { LoginForm } from "@/components/login-form";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log In",
};

export default function LoginPage() {
  return (
    <main className="">
      <div className="my-15 gap-5 flex items-center justify-center flex-col">
        <h1 className="text-center">Sign In</h1>
        <LoginForm />
      </div>
    </main>
  );
}
