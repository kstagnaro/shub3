import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { users } from "@/drizzle/schema";
import SidebarNav from "@/components/sidebar-nav";

async function getUser() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUser();

  if (!user) {
    redirect("/login");
  }

  let userProfile = null;
  try {
    const results = await db
      .select()
      .from(users)
      .where(eq(users.id, user.id))
      .limit(1);
    userProfile = results[0] ?? null;
  } catch {
    // DB not configured yet — degrade gracefully
  }

  const displayName =
    userProfile?.name ?? user.user_metadata?.full_name ?? user.email ?? "User";
  const role = userProfile?.role ?? "agent";

  return (
    <div className="flex h-screen overflow-hidden">
      <SidebarNav
        userName={displayName}
        userEmail={user.email ?? ""}
        userRole={role}
      />
      <div className="flex-1 flex flex-col overflow-hidden bg-slate-50">
        {children}
      </div>
    </div>
  );
}
