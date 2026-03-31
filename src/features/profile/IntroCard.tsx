import { Briefcase, MapPin, User } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function IntroCard() {
  return (
    <Card className="bg-gradient-to-br from-white/10 via-white/5 to-transparent">
      <CardHeader>
        <CardTitle>Intro</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <Briefcase className="h-4 w-4 text-indigo-300" />
          <span>Lead Product Designer at Lumen Labs</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <MapPin className="h-4 w-4 text-cyan-300" />
          <span>Cape Town, South Africa</span>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <User className="h-4 w-4 text-purple-300" />
          <span>@avery.lane</span>
        </div>
      </CardContent>
    </Card>
  );
}
