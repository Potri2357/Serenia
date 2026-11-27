import type { Metadata } from "next";
import { LoginForm } from "@/components/site/LoginForm";
import { ThreeAmbientAura } from "@/components/site/ThreeAmbientAura";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to Serenia Reiki Sanctuary.",
};

export default function LoginPage() {
  return (
    <div className="relative overflow-hidden py-16 sm:py-24">
      <ThreeAmbientAura />
      <div className="container-serenia relative z-10">
        <LoginForm />
      </div>
    </div>
  );
}
