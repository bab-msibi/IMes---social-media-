import Link from "next/link";
import { Calendar, Compass, Folder, Home, Image, Newspaper } from "lucide-react";

import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", icon: Home, href: "/", active: true },
  { label: "Latest News", icon: Newspaper, href: "/" },
  { label: "Explore", icon: Compass, href: "/" },
  { label: "Files", icon: Folder, href: "/" },
  { label: "Gallery", icon: Image, href: "/" },
  { label: "Events", icon: Calendar, href: "/" },
];

const favourites = [
  "Forests",
  "Birds",
  "Nature",
  "Animals",
  "Travel",
  "Minimal",
];

export function SidebarContent({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-6 border-r border-white/10 bg-[#0b0f17]/80 px-6 py-8 backdrop-blur-xl",
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-400 text-lg font-bold text-white shadow-md shadow-indigo-500/25">
          N
        </div>
        <div>
          <p className="text-lg font-semibold tracking-wide text-white font-[var(--font-space-grotesk)]">
            Nebula
          </p>
          <p className="text-xs text-slate-400">Social dashboard</p>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Navigation
        </p>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white",
                  item.active &&
                    "bg-gradient-to-r from-indigo-500/20 via-purple-500/10 to-transparent text-white shadow-[0_0_14px_-8px_rgba(99,102,241,0.7)]"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Your Favourite
        </p>
        <div className="space-y-2">
          {favourites.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-300"
            >
              <span>{item}</span>
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.45)]" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-5">
        <p className="text-sm font-semibold">Upgrade to Nebula Pro</p>
        <p className="mt-2 text-xs text-slate-400">
          Unlock analytics, AI insights, and unlimited file uploads.
        </p>
      </div>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:flex-col">
      <SidebarContent />
    </aside>
  );
}
