import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { listBookings, listEnquiries } from "@/lib/storage";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminDashboard } from "@/components/admin/AdminDashboard";

export const metadata: Metadata = {
  title: "Healer Portal",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return (
      <div className="container-serenia py-16">
        <AdminLoginForm />
      </div>
    );
  }

  const [bookings, enquiries] = await Promise.all([
    listBookings(),
    listEnquiries(),
  ]);

  return (
    <div className="container-serenia py-12 sm:py-16">
      <AdminDashboard
        initialBookings={bookings}
        initialEnquiries={enquiries}
      />
    </div>
  );
}
