// components/login-form.tsx
"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/actions";

export function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined,
  );

  return (
    <form action={formAction} className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <label htmlFor="email">Email</label>
        <input
          className="w-70 ml-2"
          id="email"
          type="email"
          name="email"
          required
        />
      </div>
      <div className="flex justify-between items-center">
        <label htmlFor="password">Password</label>
        <input
          className="w-70 ml-2"
          id="password"
          type="password"
          name="password"
          minLength={6}
          required
        />
      </div>
      <button
        className="primary-button mt-5"
        aria-disabled={isPending}
        type="submit"
      >
        {isPending ? "Signing in..." : "Sign In"}
      </button>
      {errorMessage && <p role="alert">{errorMessage}</p>}
    </form>
  );
}
