import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-offwhite p-5">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Image src="/images/logo.svg" alt="Priti Carbon" width={200} height={28} unoptimized priority />
        </div>
        <div className="rounded-2xl border border-line bg-white p-7 shadow-sm">
          <h1 className="text-xl font-bold">Team sign in</h1>
          <p className="mt-1 text-sm text-muted">For Priti Carbon team members only.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
