"use client";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { BarChart, Users, DollarSign } from "lucide-react";

const adminNavItems = [
  { href: "/panel-admin", label: "Dashboard", icon: BarChart },
  { href: "/panel-admin/clientes", label: "Clientes", icon: Users },
  { href: "/panel-admin/reportes", label: "Reportes", icon: DollarSign },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <DashboardLayout navItems={adminNavItems}>
        {children}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
