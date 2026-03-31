"use client";

import { RightSidebarContent } from "@/features/sidebar/RightSidebar";

export function MobileRightSidebar() {
  return (
    <section className="space-y-4 lg:hidden">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-white">Community</h2>
        <span className="text-xs text-slate-500">Stories & contacts</span>
      </div>
      <RightSidebarContent variant="mobile" />
    </section>
  );
}
