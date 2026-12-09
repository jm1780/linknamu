import Image from "next/image";
import type { Profile } from "@/data/profile";

type Props = {
  profile: Profile;
};

// 가로로 긴 원본(약 2.14:1) 비율. 같은 값을 두 Image에 넘겨 같은 파일을 한 번만 받아옵니다.
const IMG_WIDTH = 377;
const IMG_HEIGHT = 176;

export default function ProfileHeader({ profile }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_12px_32px_-8px_rgba(150,90,50,0.35)] ring-1 ring-black/5 dark:bg-white/10 dark:ring-white/10">
        <div className="relative h-40 w-40 overflow-hidden rounded-full sm:h-44 sm:w-44">
          {/* 위아래 빈 공간을 채우는 흐린 배경 */}
          <Image
            src={profile.imageUrl}
            alt=""
            aria-hidden
            width={IMG_WIDTH}
            height={IMG_HEIGHT}
            quality={90}
            priority
            className="absolute inset-0 h-full w-full scale-125 object-cover blur-lg brightness-105"
          />
          {/* 사진 전체가 보이도록 원 안에 맞춤 */}
          <Image
            src={profile.imageUrl}
            alt={`${profile.name} 프로필 사진`}
            width={IMG_WIDTH}
            height={IMG_HEIGHT}
            quality={90}
            priority
            className="relative h-full w-full object-contain"
          />
        </div>
      </div>
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{profile.name}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-foreground/60">
        {profile.bio}
      </p>
    </section>
  );
}
