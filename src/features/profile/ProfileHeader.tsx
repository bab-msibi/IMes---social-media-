import Image from "next/image";
import { MapPin, Sparkles } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function ProfileHeader() {
  return (
    <section className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl border border-white/10">
        <div className="relative h-44 w-full sm:h-56">
          <Image
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
            alt="Mountain cover"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative -mt-8 flex flex-col gap-4 px-4 pb-6 sm:-mt-10 sm:flex-row sm:items-end sm:justify-between sm:px-6">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 p-1 shadow-md shadow-indigo-500/20">
              <Avatar className="h-16 w-16 sm:h-20 sm:w-20">
                <AvatarImage src="https://i.pravatar.cc/150?img=32" />
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-white font-[var(--font-space-grotesk)] sm:text-2xl">
                Avery Lane
              </h1>
              <p className="text-sm text-slate-300">
                Building luminous social experiences.
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <Badge variant="glow">
                  <Sparkles className="mr-1 h-3 w-3" />
                  Pro Creator
                </Badge>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5" />
                  Cape Town, SA
                </span>
              </div>
            </div>
          </div>

          <Tabs defaultValue="timeline" className="w-full sm:w-auto">
            <TabsList>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="friends">Friends</TabsTrigger>
              <TabsTrigger value="photos">Photos</TabsTrigger>
              <TabsTrigger value="more">More</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
