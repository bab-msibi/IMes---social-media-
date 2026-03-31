import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function UserListItem({
  name,
  avatar,
  status,
  detail,
}: {
  name: string;
  avatar: string;
  status: "online" | "away" | "offline";
  detail: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 transition-all hover:bg-white/10">
      <div className="relative">
        <Avatar className="h-10 w-10">
          <AvatarImage src={avatar} />
          <AvatarFallback>{name.slice(0, 2)}</AvatarFallback>
        </Avatar>
        <span
          className={cn(
            "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-[#0b0f17]",
            status === "online" && "bg-emerald-400",
            status === "away" && "bg-amber-400",
            status === "offline" && "bg-slate-500"
          )}
        />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-200">{name}</p>
        <p className="text-xs text-slate-500">{detail}</p>
      </div>
    </div>
  );
}
