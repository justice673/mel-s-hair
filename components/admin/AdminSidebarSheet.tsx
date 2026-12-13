"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { PiListLight } from "react-icons/pi";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { adminNavLinks } from "@/components/admin/admin-nav-links";
import LogoutButton from "@/components/admin/LogoutButton";

export default function AdminSidebarSheet() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu" className="lg:hidden">
          <PiListLight size={20} />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="flex w-[min(100%,20rem)] flex-col gap-0 bg-sidebar p-0 text-sidebar-foreground"
      >
        <SheetHeader className="flex-row items-center gap-3 border-b border-sidebar-border px-5 py-5">
          <Image
            src="/images/mel's-logo.PNG"
            alt=""
            width={40}
            height={40}
            className="size-10 shrink-0 rounded-md object-contain"
          />
          <div className="min-w-0">
            <SheetTitle className="truncate font-heading text-xl font-medium text-sidebar-foreground">
              Mel&apos;s Lux Hairs
            </SheetTitle>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-sidebar-foreground/50">
              Admin
            </p>
          </div>
        </SheetHeader>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {adminNavLinks.map((link) => {
              const active = link.exact
                ? pathname === link.href
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-[0.9rem] font-medium transition-colors ${
                      active
                        ? "bg-sidebar-accent text-sidebar-foreground"
                        : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    }`}
                  >
                    <link.icon size={18} />
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <SheetFooter className="border-t border-sidebar-border px-3 py-4">
          <LogoutButton />
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
