// app/login/page.tsx
import { LoginForm } from "@/components/login-form";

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
