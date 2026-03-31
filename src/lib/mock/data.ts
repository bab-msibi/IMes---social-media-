import type { Post, User } from "@/lib/types";

export const users: User[] = [
  {
    id: "u-1",
    name: "Avery Lane",
    username: "@avery.lane",
    title: "Product Designer",
    location: "Cape Town, SA",
    avatar: "https://i.pravatar.cc/150?img=32",
    status: "online",
    lastActive: "2m ago",
  },
  {
    id: "u-2",
    name: "Luca Reyes",
    username: "@lucareyes",
    title: "Motion Artist",
    location: "Lagos, NG",
    avatar: "https://i.pravatar.cc/150?img=14",
    status: "online",
    lastActive: "5m ago",
  },
  {
    id: "u-3",
    name: "Harper Zhou",
    username: "@harperz",
    title: "Community Lead",
    location: "Singapore",
    avatar: "https://i.pravatar.cc/150?img=48",
    status: "away",
    lastActive: "18m ago",
  },
  {
    id: "u-4",
    name: "Noah Patel",
    username: "@noahp",
    title: "Photographer",
    location: "Austin, TX",
    avatar: "https://i.pravatar.cc/150?img=12",
    status: "online",
    lastActive: "1h ago",
  },
  {
    id: "u-5",
    name: "Zara Kim",
    username: "@zarak",
    title: "UX Researcher",
    location: "Seoul, KR",
    avatar: "https://i.pravatar.cc/150?img=5",
    status: "offline",
    lastActive: "3h ago",
  },
  {
    id: "u-6",
    name: "Eden Brooks",
    username: "@edenb",
    title: "Social Strategist",
    location: "Berlin, DE",
    avatar: "https://i.pravatar.cc/150?img=21",
    status: "online",
    lastActive: "20m ago",
  },
];

export const posts: Post[] = [
  {
    id: "p-1",
    userId: "u-1",
    content:
      "Spent the afternoon refining the Aurora dashboard layout — loving the way the gradients catch the light. Thoughts on the new navigation hierarchy?",
    images: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
    ],
    createdAt: "32m ago",
    likes: 218,
    comments: 34,
    shares: 12,
  },
  {
    id: "p-2",
    userId: "u-2",
    content:
      "Captured some motion loops for the winter campaign. The neon trails feel alive in the dark — drop a reaction if you want the process breakdown.",
    images: [
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1492724441997-5dc865305da6?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1487412912498-0447578fcca8?q=80&w=1200&auto=format&fit=crop",
    ],
    createdAt: "1h ago",
    likes: 402,
    comments: 68,
    shares: 40,
  },
  {
    id: "p-3",
    userId: "u-4",
    content:
      "Golden hour in the canyon today. The light was unreal — can’t wait to edit the series tonight.",
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop",
    ],
    createdAt: "4h ago",
    likes: 189,
    comments: 21,
    shares: 9,
  },
];
