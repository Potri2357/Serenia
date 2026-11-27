import type { Metadata } from "next";
import { LoginForm } from "@/components/site/LoginForm";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to Serenia Reiki Healing Centre.",
};

export default function LoginPage() {
  return (
    <div className="container-serenia flex min-h-[calc(100vh-14rem)] items-center justify-center py-12 sm:py-16">
      <div className="w-full">
        <LoginForm />
      </div>
    </div>
  );
}
