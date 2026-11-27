import type { Metadata } from "next";
import { getServices } from "@/lib/content";
import { SessionsExplorer } from "@/components/site/SessionsExplorer";

export const metadata: Metadata = {
  title: "Reiki Sessions",
  description:
    "Compare in-person Reiki sessions in Adyar, Chennai and live distance Reiki sessions across time zones.",
};

export default function SessionsPage() {
  const services = getServices();

  return (
    <div className="container-serenia py-12 sm:py-16">
      <div className="max-w-2xl space-y-4 mb-12">
        <h1 className="font-display text-4xl sm:text-5xl text-ink">
          Reiki Healing Sessions
        </h1>
        <p className="text-lg text-muted leading-relaxed">
          Choose an unhurried in-person visit in our sunlit Adyar room or a live distance session from the comfort of home.
        </p>
      </div>
      <SessionsExplorer services={services} />
    </div>
  );
}
