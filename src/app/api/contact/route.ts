import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_CONTACT_LENGTH = 80;
const MAX_MESSAGE_LENGTH = 500;
const DEFAULT_PROJECT_ID = "portifolioelieds-1742338758804";
const DEFAULT_CONTACT_EMAIL = "eliglunadev@gmail.com";

type ContactPayload = {
  contact?: unknown;
  message?: unknown;
  token?: unknown;
  expectedAction?: unknown;
};

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as ContactPayload;
    const { contact, message, token, expectedAction } = payload;

    if (
      typeof contact !== "string" ||
      typeof message !== "string" ||
      typeof token !== "string" ||
      typeof expectedAction !== "string"
    ) {
      return NextResponse.json({ error: "Dados inválidos." }, { status: 400 });
    }

    const trimmedContact = contact.trim();
    const trimmedMessage = message.trim();

    if (!EMAIL_PATTERN.test(trimmedContact) || trimmedContact.length > MAX_CONTACT_LENGTH) {
      return NextResponse.json(
        { error: "Informe um e-mail válido." },
        { status: 400 }
      );
    }

    if (trimmedMessage.length === 0 || trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: "A mensagem deve ter entre 1 e 500 caracteres." },
        { status: 400 }
      );
    }

    const recaptchaKey = process.env.RECAPTCHA_API_KEY;
    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

    if (!recaptchaKey || !siteKey) {
      console.error("Variáveis do reCAPTCHA não configuradas.");
      return NextResponse.json(
        { error: "Formulário temporariamente indisponível." },
        { status: 500 }
      );
    }

    const projectId = process.env.RECAPTCHA_PROJECT_ID ?? DEFAULT_PROJECT_ID;
    const verificationResponse = await fetch(
      `https://recaptchaenterprise.googleapis.com/v1/projects/${projectId}/assessments?key=${recaptchaKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event: {
            token,
            expectedAction,
            siteKey,
          },
        }),
      }
    );

    if (!verificationResponse.ok) {
      console.error("Falha na requisição do reCAPTCHA:", verificationResponse.status);
      return NextResponse.json(
        { error: "Não foi possível validar o reCAPTCHA. Tente novamente." },
        { status: 502 }
      );
    }

    const verification = await verificationResponse.json();

    if (!verification.tokenProperties?.valid) {
      return NextResponse.json(
        { error: "Falha na verificação do reCAPTCHA. Tente novamente." },
        { status: 400 }
      );
    }

    const contactEmail = process.env.CONTACT_EMAIL ?? DEFAULT_CONTACT_EMAIL;
    const mailResponse = await fetch(
      `https://formsubmit.co/ajax/${contactEmail}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: trimmedContact,
          message: trimmedMessage,
          _subject: "Novo contato pelo portfólio",
          _template: "table",
        }),
      }
    );

    if (!mailResponse.ok) {
      const details = await mailResponse.text().catch(() => "");
      console.error("Falha ao enviar e-mail:", mailResponse.status, details);
      return NextResponse.json(
        { error: "Não foi possível enviar a mensagem. Tente novamente." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Erro ao processar contato:", error);
    return NextResponse.json(
      { error: "Ocorreu um erro inesperado. Tente novamente." },
      { status: 500 }
    );
  }
}
