"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { Header } from "@/components/layout/header";
import { Sidebar } from "@/components/layout/sidebar";
import { cn } from "@/lib/utils";

export default function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const locale = useLocale();

  return (
    <div className="min-h-screen bg-background">
      <div className="flex h-screen">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div
          className={cn(
            "flex-1 flex flex-col min-w-0",
            locale === "ar" ? "md:order-1" : "md:order-2"
          )}
        >
          <Header onMenuClick={() => setSidebarOpen(true)} />

          <main className="flex-1 overflow-auto p-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
