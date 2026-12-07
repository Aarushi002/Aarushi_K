export type AiVideoCategory =
  | "Explainers"
  | "Kids' poems & stories"
  | "Cleaning & ASMR"
  | "Series"
  | "Ads"
  | "Widescreen 16:9";

export interface AiVideo {
  id: string;
  title: string;
  category: AiVideoCategory;
  client?: string;
  description: string;
  duration: string;
  landscape?: boolean;
  // Use this instead of a local file for anything hosted on YouTube or Vimeo,
  // e.g. "https://www.youtube-nocookie.com/embed/VIDEO_ID"
  embedUrl?: string;
}

export const aiVideoCategories: AiVideoCategory[] = [
  "Explainers",
  "Kids' poems & stories",
  "Cleaning & ASMR",
  "Series",
  "Ads",
  "Widescreen 16:9",
];

export const videoSrc = (v: AiVideo) => `/videos/${v.id}.mp4`;
export const videoPoster = (v: AiVideo) => `/videos/posters/${v.id}.jpg`;

export const aiVideos: AiVideo[] = [
  {
    id: "kanimaya",
    title: "Kanimaya: The Last Christmas Wish",
    category: "Widescreen 16:9",
    description: "A ten-minute animated short film, made end to end with AI video tools.",
    duration: "10:37",
    landscape: true,
  },
  {
    id: "ira-ep1",
    title: "Ira, episode 1",
    category: "Series",
    description: "The first episode of Ira, a vertical story series.",
    duration: "1:07",
  },
  {
    id: "ira-ep2",
    title: "Ira, episode 2",
    category: "Series",
    description: "Episode two of Ira.",
    duration: "0:58",
  },
  {
    id: "ira-ep3",
    title: "Ira, episode 3",
    category: "Series",
    description: "Episode three of Ira.",
    duration: "1:37",
  },

  {
    id: "ously-ad",
    title: "OUSLY premium ad",
    client: "OUSLY",
    category: "Ads",
    description: "A 15-second vertical ad for OUSLY.",
    duration: "0:15",
  },

  {
    id: "what-if-clocks",
    title: "What if every clock on Earth was off by one second?",
    category: "Explainers",
    description: "Short explainer on what one lost second would break.",
    duration: "0:56",
  },
  {
    id: "what-if-gps",
    title: "What if GPS stopped working for 24 hours?",
    category: "Explainers",
    description: "Short explainer on a day without GPS.",
    duration: "0:53",
  },
  {
    id: "what-if-teeth",
    title: "What if you didn't brush your teeth for a year?",
    category: "Explainers",
    description: "Short explainer on a year without brushing.",
    duration: "0:54",
  },
  {
    id: "what-if-earth-hole",
    title: "What if you dug a hole straight through the Earth?",
    category: "Explainers",
    description: "Short explainer on falling through the planet.",
    duration: "0:52",
  },
  {
    id: "what-if-no-sleep",
    title: "What if you stopped sleeping?",
    category: "Explainers",
    description: "Short explainer on what happens without sleep.",
    duration: "0:54",
  },
  {
    id: "health-ai",
    title: "Health AI",
    category: "Explainers",
    description: "Health explainer reel.",
    duration: "0:33",
  },

  {
    id: "nani-mangoes",
    title: "Nani and the mangoes",
    category: "Kids' poems & stories",
    description: "Animated kids' story about Nani and her mangoes.",
    duration: "2:30",
  },
  {
    id: "kids-story",
    title: "Kids' story",
    category: "Kids' poems & stories",
    description: "Animated story for young children.",
    duration: "1:20",
  },
  {
    id: "dragon-poem",
    title: "Dragon poem",
    category: "Kids' poems & stories",
    description: "Animated children's poem about a dragon.",
    duration: "0:37",
  },
  {
    id: "ducks-song",
    title: "Ducks song",
    category: "Kids' poems & stories",
    description: "Sing-along song about ducks.",
    duration: "0:28",
  },
  {
    id: "rabbit-poem",
    title: "Rabbit poem",
    category: "Kids' poems & stories",
    description: "Short animated poem about a rabbit.",
    duration: "0:20",
  },
  {
    id: "kids-poem-1",
    title: "Kids' poem 1",
    category: "Kids' poems & stories",
    description: "Nursery-style animated poem.",
    duration: "0:33",
  },
  {
    id: "kids-poem-2",
    title: "Kids' poem 2",
    category: "Kids' poems & stories",
    description: "Nursery-style animated poem.",
    duration: "0:33",
  },
  {
    id: "kids-poem-3",
    title: "Kids' poem 3",
    category: "Kids' poems & stories",
    description: "Nursery-style animated poem.",
    duration: "0:15",
  },

  {
    id: "deep-clean-house",
    title: "Deep cleaning an entire house",
    category: "Widescreen 16:9",
    description: "Long-form cleaning video, a whole house from start to finish.",
    duration: "15:47",
    landscape: true,
  },
  {
    id: "ceiling-fan",
    title: "Ten years of grime on one ceiling fan",
    category: "Cleaning & ASMR",
    description: "Before-and-after clean of a neglected ceiling fan.",
    duration: "0:48",
  },
  {
    id: "dirt-one-room",
    title: "All this dirt was hiding in one room",
    category: "Cleaning & ASMR",
    description: "One room, grimy to spotless.",
    duration: "0:44",
  },
  {
    id: "burnt-pan",
    title: "Burnt pan to spotless",
    category: "Cleaning & ASMR",
    description: "Restoring a scorched pan.",
    duration: "1:02",
  },
  {
    id: "forgotten-places",
    title: "Cleaning the places everyone forgets",
    category: "Cleaning & ASMR",
    description: "The corners of a home nobody gets to.",
    duration: "0:56",
  },
  {
    id: "extreme-deep-clean",
    title: "Extreme deep clean",
    category: "Cleaning & ASMR",
    description: "Filthy to spotless, with close-up sound.",
    duration: "0:42",
  },
  {
    id: "patio-power-wash",
    title: "Patio power wash",
    category: "Cleaning & ASMR",
    description: "Power-washing a dirty outdoor patio.",
    duration: "0:49",
  },
  {
    id: "floor-was-black",
    title: "I thought this floor was black",
    category: "Cleaning & ASMR",
    description: "A floor that turns out not to be black at all.",
    duration: "0:52",
  },
  {
    id: "kitchen",
    title: "Kitchen clean",
    category: "Cleaning & ASMR",
    description: "Kitchen deep clean with close-ups.",
    duration: "0:59",
  },
  {
    id: "bathroom",
    title: "This bathroom hasn't been cleaned in months",
    category: "Cleaning & ASMR",
    description: "A neglected bathroom brought back.",
    duration: "0:43",
  },
];
