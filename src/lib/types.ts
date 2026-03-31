export type User = {
  id: string;
  name: string;
  username: string;
  title: string;
  location: string;
  avatar: string;
  status: "online" | "away" | "offline";
  lastActive: string;
};

export type Post = {
  id: string;
  userId: string;
  content: string;
  images: string[];
  createdAt: string;
  likes: number;
  comments: number;
  shares: number;
};
