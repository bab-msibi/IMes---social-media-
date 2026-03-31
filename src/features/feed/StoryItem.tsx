import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function StoryItem({
  name,
  avatar,
  timestamp,
}: {
  name: string;
  avatar: string;
  timestamp: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 transition-all hover:bg-white/10">
      <div className="rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 p-0.5">
        <Avatar className="h-10 w-10">
          <AvatarImage src={avatar} />
          <AvatarFallback>{name.slice(0, 2)}</AvatarFallback>
        </Avatar>
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-200">{name}</p>
        <p className="text-xs text-slate-500">{timestamp}</p>
      </div>
    </div>
  );
}
