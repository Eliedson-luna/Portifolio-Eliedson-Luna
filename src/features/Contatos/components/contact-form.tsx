"use client";

import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import { FaCircleCheck, FaPaperPlane, FaTriangleExclamation } from "react-icons/fa6";
import { Button } from "@/shared/components/ui/button";
import { siteConfig } from "@/shared/lib/site";

const MAX_CONTACT_LENGTH = 80;
const MAX_MESSAGE_LENGTH = 500;

type Status =
  | { type: "idle" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm({ siteKey }: { siteKey: string }) {
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [captchaValue, setCaptchaValue] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: "idle" });

    if (!captchaValue) {
      setStatus({
        type: "error",
        message: "Confirme que você não é um robô antes de enviar.",
      });
      return;
    }

    if (contact.trim().length === 0 || message.trim().length === 0) {
      setStatus({
        type: "error",
        message: "Preencha seu e-mail e sua mensagem.",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contact: contact.trim(),
          message: message.trim(),
          token: captchaValue,
          expectedAction: "submit_form",
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setStatus({
          type: "error",
          message: data?.error ?? "Não foi possível enviar a mensagem. Tente novamente.",
        });
        recaptchaRef.current?.reset();
        setCaptchaValue(null);
        return;
      }

      setStatus({
        type: "success",
        message: "Mensagem enviada com sucesso! Responderei o mais breve possível.",
      });
      setContact("");
      setMessage("");
      recaptchaRef.current?.reset();
      setCaptchaValue(null);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
      setStatus({
        type: "error",
        message: "Ocorreu um erro ao enviar a mensagem. Tente novamente.",
      });
      recaptchaRef.current?.reset();
      setCaptchaValue(null);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!siteKey) {
    return (
      <div className="rounded-2xl border border-border bg-background p-5 text-sm leading-relaxed text-muted-foreground">
        O formulário está temporariamente indisponível. Envie um e-mail
        diretamente para{" "}
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-accent underline-offset-4 hover:underline"
        >
          {siteConfig.email}
        </a>
        .
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="contact-email"
          className="mb-2 block text-sm font-medium"
        >
          Seu e-mail
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          maxLength={MAX_CONTACT_LENGTH}
          placeholder="voce@exemplo.com"
          className="h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none"
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium"
          >
            Sua mensagem
          </label>
          <span className="font-mono text-xs text-muted-foreground">
            {message.length}/{MAX_MESSAGE_LENGTH}
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={MAX_MESSAGE_LENGTH}
          placeholder="Conte um pouco sobre o projeto ou oportunidade..."
          className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-sm leading-relaxed text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-accent focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="overflow-x-auto">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={siteKey}
            onChange={setCaptchaValue}
          />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? "Enviando..." : "Enviar mensagem"}
          {!isSubmitting && (
            <FaPaperPlane className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </Button>
      </div>

      {status.type === "success" && (
        <p
          role="status"
          aria-live="polite"
          className="flex items-start gap-2 rounded-xl border border-success/30 bg-success/10 p-3 text-sm text-success"
        >
          <FaCircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {status.message}
        </p>
      )}

      {status.type === "error" && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 p-3 text-sm text-danger"
        >
          <FaTriangleExclamation
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          />
          {status.message}
        </p>
      )}
    </form>
  );
}
