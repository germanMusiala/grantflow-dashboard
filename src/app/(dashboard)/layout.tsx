"use client";

import { useState } from "react";
import SideBar from "@/components/layout/SideBar";
import TopNav from "@/components/layout/TopNav";



export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/*mobile overlay*/}
      {mobileOpen && 
        <div
        className="fixed inset-0 z-30 bg-black/30 md:hidden"
        onClick={() => setMobileOpen(false)}
        />
      }
      {/* Sidebar */}
      <SideBar collapsed={collapsed} setCollapsed={setCollapsed} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen}/>

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopNav onMenuClick={() => setMobileOpen(true)} />

        <main className="flex-1 overflow-y-auto p-4">
          {children}
        </main>
      </div>
    </div>
  );
}

