import type { Metadata } from "next";
import AdminDashboard from "@/app/admin/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard | Dr. Supriya Hajela",
  description: "Admin access for managing clinic content and appointment records.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminDashboard />;
}
