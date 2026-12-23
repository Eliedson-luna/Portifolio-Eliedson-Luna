import type { Metadata } from "next";
import PageProjectsBody from "@/features/Projetos";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Conheça os projetos de Eliedson Luna: aplicações web, APIs e apps mobile desenvolvidos com React, Next.js, Node.js e React Native.",
  alternates: { canonical: "/projetos" },
};

export default function Projetos() {
  return <PageProjectsBody />;
}
