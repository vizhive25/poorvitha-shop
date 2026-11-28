import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";

export const metadata: Metadata = { title: "Page not found", robots: { index: false }, alternates: {} };

export default function NotFound() {
  return <NotFoundContent />;
}
