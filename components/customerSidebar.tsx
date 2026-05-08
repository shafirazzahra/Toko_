"use client";

import { useState } from "react";
import Link from "next/link";

interface AdminSidebarProps {
  children: React.ReactNode;
}

export default function AdminSidebar({ children }: AdminSidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:flex block">
      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center justify-between bg-gray-800 text-white p-4">
        <span className="font-bold">Admin Panel</span>
        <button onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* Overlay Mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          md:relative fixed z-50 top-0 left-0 h-full w-64 bg-gray-900 text-white
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >
        <div className="p-4 text-lg font-bold border-b border-gray-700">
          Admin Panel
        </div>

        <nav className="p-4 space-y-2">
          <Link href="/customer/dashboard" className="block p-2 rounded hover:bg-gray-700">
            Dashboard
          </Link>
          <Link href="/customer/Profile" className="block p-2 rounded hover:bg-gray-700">
            Profile
          </Link>
          <Link href="/customer/payments" className="block p-2 rounded hover:bg-gray-700">
            Payments
          </Link>
          <Link href="/customer/logout" className="block p-2 rounded hover:bg-gray-700">
            Logout
          </Link>
          <Link href="/customer/settings" className="block p-2 rounded hover:bg-gray-700">
            Settings
          </Link>
        </nav>
      </aside>
      <div className="w-full">
        {children}
      </div>
    </div>
  );
}


