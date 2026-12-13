import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminSidebarSheet from "@/components/admin/AdminSidebarSheet";
import { isAuthenticated } from "@/lib/auth/session";

export const instant = false;

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  if (!(await isAuthenticated())) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-pearl">
      <AdminSidebar />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b border-line bg-pearl px-4 lg:hidden">
          <AdminSidebarSheet />
          <p className="font-heading text-[1.05rem] font-medium leading-none text-cocoa">
            Mel&apos;s Lux Hairs
            <span className="ml-2 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-cocoa-muted">
              Admin
            </span>
          </p>
        </header>
        <div className="flex-1 p-5 sm:p-8">{children}</div>
      </div>
    </div>
  );
}
