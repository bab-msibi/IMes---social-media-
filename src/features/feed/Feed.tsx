"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchPosts, fetchUsers } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import { PostCard } from "@/features/feed/PostCard";

export function Feed() {
  const postsQuery = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const usersQuery = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const usersById = new Map(usersQuery.data?.map((user) => [user.id, user]));

  if (postsQuery.isLoading || usersQuery.isLoading) {
    return (
      <div className="space-y-6">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-3xl border border-white/10 bg-white/5 p-6"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="h-11 w-11 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-3 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <Skeleton className="mt-4 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-5/6" />
            <Skeleton className="mt-4 h-48 w-full rounded-2xl" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {postsQuery.data?.map((post) => (
        <PostCard key={post.id} post={post} user={usersById.get(post.userId)} />
      ))}
    </div>
  );
}
