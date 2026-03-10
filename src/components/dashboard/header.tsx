
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Store, BookOpen, User, LibraryBig, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function DashboardHeader() {
  const pathname = usePathname();

  const navItems = [
    { name: "Store", href: "/dashboard/store", icon: Store },
    { name: "Edu", href: "/dashboard/edu", icon: GraduationCap },
    { name: "Library", href: "/dashboard/library", icon: LibraryBig },
    { name: "Profile", href: "/dashboard/profile", icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <GraduationCap className="h-7 w-7 text-primary group-hover:scale-110 transition-transform" />
          <span className="text-xl font-headline font-bold text-primary">Myschool</span>
        </Link>

        <nav className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "gap-2 font-medium transition-all px-4 rounded-full",
                    isActive ? "bg-secondary text-primary shadow-sm" : "hover:bg-primary/5 text-muted-foreground hover:text-primary"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.name}</span>
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="rounded-full relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
          </Button>
          <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <User className="h-5 w-5 text-primary" />
          </div>
        </div>
      </div>
    </header>
  );
}
