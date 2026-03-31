import { Sidebar } from "@/features/sidebar/Sidebar";
import { RightSidebar } from "@/features/sidebar/RightSidebar";
import { MobileSidebar } from "@/features/sidebar/MobileSidebar";
import { MobileRightSidebar } from "@/features/sidebar/MobileRightSidebar";
import { ProfileHeader } from "@/features/profile/ProfileHeader";
import { IntroCard } from "@/features/profile/IntroCard";
import { PostComposer } from "@/features/feed/PostComposer";
import { Feed } from "@/features/feed/Feed";

export function Dashboard() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#0b0f17]">
      <Sidebar />
      <RightSidebar />

      <MobileSidebar />
      <main className="relative z-10 mx-auto flex w-full max-w-none flex-col gap-6 px-4 py-8 sm:w-[92%] lg:w-[90%] lg:pl-[18rem] xl:pr-[20rem]">
        <ProfileHeader />

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="space-y-6">
            <PostComposer />
            <Feed />
            <MobileRightSidebar />
          </div>
          <div className="space-y-6">
            <IntroCard />
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
              <h3 className="text-base font-semibold text-white">Highlights</h3>
              <p className="mt-3 text-slate-400">
                12 new followers • 3 collaborations in progress • 5 files shared
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-slate-400">Engagement</p>
                  <p className="mt-1 text-base font-semibold text-white">+18%</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-slate-400">Reach</p>
                  <p className="mt-1 text-base font-semibold text-white">42.6k</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
