import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import { profile, links } from "@/data/profile";

export default function Home() {
  return (
    <div className="relative min-h-dvh overflow-hidden">
      {/* 글래스 카드 뒤로 은은하게 비치는 장식용 빛 번짐 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-orange-200/50 blur-3xl dark:bg-orange-900/20"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/2 h-80 w-80 rounded-full bg-rose-200/40 blur-3xl dark:bg-rose-900/20"
      />

      <main className="relative mx-auto flex w-full max-w-md flex-col items-center px-7 pb-20 pt-20 sm:px-8 sm:pt-24">
        <ProfileHeader profile={profile} />

        <ul className="mt-12 flex w-full flex-col gap-4 sm:gap-5">
          {links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
