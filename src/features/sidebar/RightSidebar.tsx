"use client";

import { useQuery } from "@tanstack/react-query";

import { cn } from "@/lib/utils";
import { fetchUsers } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import { StoryItem } from "@/features/feed/StoryItem";
import { UserListItem } from "@/features/feed/UserListItem";

export function RightSidebarContent({
  variant = "desktop",
  className,
}: {
  variant?: "desktop" | "mobile";
  className?: string;
}) {
  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const stories = users?.slice(0, 4) ?? [];
  const contacts = users?.slice(0, 6) ?? [];

  return (
    <div
      className={cn(
        variant === "desktop"
          ? "flex h-full flex-col gap-6 border-l border-white/10 bg-[#0b0f17]/80 px-6 py-8 backdrop-blur-xl"
          : "flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 px-5 py-6",
        className
      )}
    >
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-200">Stories</h3>
          <span className="text-xs text-slate-500">View all</span>
        </div>
        <div className="space-y-3">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-28" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
              ))
            : stories.map((user) => (
                <StoryItem
                  key={user.id}
                  name={user.name}
                  avatar={user.avatar}
                  timestamp={user.lastActive}
                />
              ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-200">Contacts</h3>
          <span className="text-xs text-slate-500">Online now</span>
        </div>
        <div className="space-y-3">
          {isLoading
            ? Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-3 w-14" />
                  </div>
                </div>
              ))
            : contacts.map((user) => (
                <UserListItem
                  key={user.id}
                  name={user.name}
                  avatar={user.avatar}
                  status={user.status}
                  detail={user.title}
                />
              ))}
        </div>
      </section>
    </div>
  );
}

export function RightSidebar() {
  return (
    <aside className="hidden xl:flex xl:fixed xl:inset-y-0 xl:right-0 xl:w-80 xl:flex-col">
      <RightSidebarContent variant="desktop" />
    </aside>
  );
}
