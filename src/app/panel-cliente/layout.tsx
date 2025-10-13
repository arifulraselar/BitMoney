"use client";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { BarChart, DollarSign } from "lucide-react";

const clientNavItems = [
  { href: "/panel-cliente", label: "Resumen", icon: BarChart },
  { href: "/panel-cliente/pagos", label: "Pagos", icon: DollarSign },
];

export default function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["client"]}>
      <DashboardLayout navItems={clientNavItems}>
        {children}
      </DashboardLayout>
    </ProtectedRoute>
  );
}
