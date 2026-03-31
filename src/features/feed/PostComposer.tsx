"use client";

import * as React from "react";
import { MapPin, Smile, Users } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export function PostComposer() {
  const [value, setValue] = React.useState("");

  return (
    <Card className="bg-gradient-to-br from-white/10 via-white/5 to-transparent">
      <CardContent className="space-y-4 pt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 p-0.5">
            <Avatar className="h-12 w-12">
              <AvatarImage src="https://i.pravatar.cc/150?img=32" />
              <AvatarFallback>AL</AvatarFallback>
            </Avatar>
          </div>
          <Textarea
            placeholder="Write something..."
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <Button variant="subtle" size="sm">
              <Users className="h-4 w-4" />
              People
            </Button>
            <Button variant="subtle" size="sm">
              <MapPin className="h-4 w-4" />
              Check in
            </Button>
            <Button variant="subtle" size="sm">
              <Smile className="h-4 w-4" />
              Mood
            </Button>
          </div>
          <Button
            size="sm"
            disabled={!value.trim()}
            className="w-full bg-slate-200 text-slate-900 hover:bg-slate-100 disabled:bg-slate-500/30 disabled:text-slate-400 sm:w-auto"
          >
            Share
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
