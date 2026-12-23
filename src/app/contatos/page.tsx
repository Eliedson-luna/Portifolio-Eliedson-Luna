import type { Metadata } from "next";
import ContactsPageBody from "@/features/Contatos";

export const metadata: Metadata = {
  title: "Contatos",
  description:
    "Entre em contato com Eliedson Luna por e-mail, LinkedIn, GitHub ou pelo formulário de mensagem.",
  alternates: { canonical: "/contatos" },
};

export default function ContatosPage() {
  return <ContactsPageBody />;
}
