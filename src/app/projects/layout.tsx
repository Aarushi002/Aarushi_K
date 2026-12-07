import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Websites",
  description: "Live websites by Aarushi Krishna, built with React, Node, Shopify, WordPress and WooCommerce.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
