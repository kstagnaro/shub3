"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Image,
  Mail,
  List,
  PlusCircle,
  FileCheck,
  Users,
  Settings,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavSection {
  title: string;
  items: NavItem[];
  adminOnly?: boolean;
}

const navSections: NavSection[] = [
  {
    title: "CREATE",
    items: [
      { label: "Property Marketing", href: "/dashboard/marketing", icon: Image },
      { label: "Email Signatures", href: "/dashboard/signatures", icon: Mail },
    ],
  },
  {
    title: "TRANSACTIONS",
    items: [
      { label: "All Transactions", href: "/dashboard/transactions", icon: List },
      {
        label: "New Listing",
        href: "/dashboard/transactions/new-listing",
        icon: PlusCircle,
      },
      {
        label: "Under Contract",
        href: "/dashboard/transactions/under-contract",
        icon: FileCheck,
      },
    ],
  },
  {
    title: "ADMIN",
    adminOnly: true,
    items: [
      { label: "Team Members", href: "/dashboard/admin/team", icon: Users },
      { label: "Settings", href: "/dashboard/admin/settings", icon: Settings },
    ],
  },
];

interface SidebarNavProps {
  userName: string;
  userEmail: string;
  userRole: string;
}

export default function SidebarNav({
  userName,
  userEmail,
  userRole,
}: SidebarNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const isAdmin = userRole === "admin" || userRole === "super_admin";

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  }

  const avatarLetter = userName.charAt(0).toUpperCase();

  return (
    <aside className="w-60 flex-shrink-0 bg-slate-900 flex flex-col h-screen overflow-hidden">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-slate-800">
        <p className="text-xl font-bold text-white leading-none">SHub</p>
        <p className="text-xs text-slate-400 mt-0.5">Story Home Group</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        {navSections.map((section) => {
          if (section.adminOnly && !isAdmin) return null;
          return (
            <div key={section.title} className="mb-5">
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-2 mb-1">
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href !== "/dashboard" &&
                      pathname.startsWith(item.href));
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`flex items-center gap-2.5 px-2 py-2 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-teal-600 text-white"
                            : "text-slate-400 hover:bg-slate-700 hover:text-slate-100"
                        }`}
                      >
                        <Icon className="h-4 w-4 flex-shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      {/* User section */}
      <div className="border-t border-slate-800 px-3 py-4">
        <div className="flex items-center gap-3 px-2 mb-3">
          <div className="h-8 w-8 rounded-full bg-teal-600 flex items-center justify-center flex-shrink-0">
            <span className="text-sm font-semibold text-white">
              {avatarLetter}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {userName}
            </p>
            <p className="text-xs text-slate-400 truncate">{userEmail}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm text-slate-400 hover:bg-slate-700 hover:text-slate-100 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
