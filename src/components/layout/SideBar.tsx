"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  FileText,
  ArrowLeft,
  ArrowRight,
  X
} from "lucide-react";

type SideBarProps = {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  mobileOpen: boolean;
  setMobileOpen: (v: boolean) => void;
};

export default function SideBar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }: SideBarProps) {
  const pathname = usePathname();
  
  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-40 flex flex-col
        bg-gray-200 border-r md:static md:translate-x-0
        border-gray-300 transition-all duration-300 w-64 
        ${collapsed ? "md:w-16" : "md:w-64"}
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
    >
      {/* Logo / Collapse */}
      <div className="flex items-center justify-between p-4">
        {!collapsed && (
          <span className="text-sm font-medium text-gray-700">
            GRANTFLOW
          </span>
        )}
        <button 
        className="hidden md:block"
        onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? <ArrowRight className="h-5 w-5 text-gray-600" /> : <ArrowLeft className="h-5 w-5 text-gray-600" />}
        </button>

        <button
        className="md:hidden"
        onClick={() => setMobileOpen(false)}>
          <X className="w-4 h-4 text-gray-600"/>
        </button>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-2">
        <Link
          href="/dashboard"
          className={`flex items-center gap-3 rounded px-3 py-2 text-sm ${
            pathname === "/dashboard"
              ? "bg-gray-300 font-medium"
              : "hover:bg-gray-300"
          }`}
        >
          <LayoutDashboard className="h-4 w-4" />
          {!collapsed && <span>Dashboard</span>}
        </Link>

        <Link
          href="/dashboard/clients"
          className={`flex items-center gap-3 rounded px-3 py-2 text-sm ${
            pathname === "/dashboard/clients"
              ? "bg-gray-300 font-medium"
              : "hover:bg-gray-300"
          }`}
        >
          <Users className="h-4 w-4" />
          {!collapsed && <span>Clients</span>}
        </Link>

        <Link
          href="/dashboard/grants"
          className={`flex items-center gap-3 rounded px-3 py-2 text-sm ${
            pathname === "/dashboard/grants"
              ? "bg-gray-300 font-medium"
              : "hover:bg-gray-300"
          }`}
        >
          <FileText className="h-4 w-4" />
          {!collapsed && <span>Grants</span>}
        </Link>
      </nav>
    </aside>
  );
}
