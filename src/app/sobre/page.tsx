import type { Metadata } from "next";
import PageAboutBody from "@/features/Sobre";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça Eliedson Luna, desenvolvedor frontend com experiência em React, Next.js, Node.js e React Native.",
  alternates: { canonical: "/sobre" },
};

export default function Sobre() {
  return <PageAboutBody />;
}
