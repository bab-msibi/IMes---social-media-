import Image from "next/image";
import { Heart, MessageCircle, Share2 } from "lucide-react";

import type { Post, User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function PostCard({ post, user }: { post: Post; user?: User }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 p-0.5">
              <Avatar className="h-11 w-11">
                <AvatarImage src={user?.avatar ?? ""} />
                <AvatarFallback>{user?.name?.slice(0, 2) ?? "U"}</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {user?.name ?? "Unknown User"}
              </p>
              <p className="text-xs text-slate-500">{post.createdAt}</p>
            </div>
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-400">
            {user?.title ?? ""}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-200">{post.content}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {post.images.length > 0 ? (
          <div
            className={cn(
              "grid gap-3",
              post.images.length === 1 && "grid-cols-1",
              post.images.length === 2 && "grid-cols-1 sm:grid-cols-2",
              post.images.length >= 3 && "grid-cols-1 sm:grid-cols-2"
            )}
          >
            {post.images.map((image, index) => (
              <div
                key={image}
                className={cn(
                  "relative overflow-hidden rounded-2xl",
                  post.images.length === 1 && "aspect-[16/9]",
                  post.images.length === 2 && "aspect-[4/3]",
                  post.images.length >= 3 && index === 0 && "col-span-2 aspect-[16/9]",
                  post.images.length >= 3 && index > 0 && "aspect-[4/3]"
                )}
              >
                <Image
                  src={image}
                  alt="Post image"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        ) : null}
      </CardContent>
      <CardFooter className="flex flex-col gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>{post.likes} likes</span>
          <span>•</span>
          <span>{post.comments} comments</span>
          <span>•</span>
          <span>{post.shares} shares</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm">
            <Heart className="h-4 w-4" />
            Like
          </Button>
          <Button variant="ghost" size="sm">
            <MessageCircle className="h-4 w-4" />
            Comment
          </Button>
          <Button variant="ghost" size="sm">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
