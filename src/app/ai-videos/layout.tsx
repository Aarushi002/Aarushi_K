import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI videos",
  description: "Short films, ads, explainers and reels made by Aarushi Krishna with AI video tools.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
