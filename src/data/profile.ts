// 보여주기용 더미 데이터입니다. 나중에 실제 내용으로 바꿔 주세요.

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
};

export const profile: Profile = {
  name: "김 개발",
  bio: "풀스택 개발자| AI 개발에 관심이 많음",
  imageUrl: "/lisboa.jpg",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://example.com/" },
];
