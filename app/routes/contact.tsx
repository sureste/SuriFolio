import { data, Form, useActionData, useNavigation } from "react-router";
import type { Route } from "./+types/contact";

type ActionData = {
  ok: boolean;
  message: string;
  fields?: {
    name?: string;
    email?: string;
    message?: string;
  };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function meta({}: Route.MetaArgs) {
  return [
    { title: "SuriFolio | Contact" },
    { name: "description", content: "Send Antonio a message." },
  ];
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const company = String(formData.get("company") || "").trim();

  const fields = { name, email, message };

  if (company) {
    return data<ActionData>({ ok: true, message: "Message sent." });
  }

  if (!name || !email || !message) {
    return data<ActionData>(
      { ok: false, message: "Name, email, and message are required.", fields },
      { status: 400 }
    );
  }

  if (!emailPattern.test(email)) {
    return data<ActionData>(
      { ok: false, message: "Enter a valid email address.", fields },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return data<ActionData>(
      {
        ok: false,
        message: "Email is not configured yet. Add RESEND_API_KEY and CONTACT_TO_EMAIL.",
        fields,
      },
      { status: 500 }
    );
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    }),
  });

  if (!response.ok) {
    return data<ActionData>(
      {
        ok: false,
        message: "The email service rejected the message. Check your Resend settings.",
        fields,
      },
      { status: 502 }
    );
  }

  return data<ActionData>({ ok: true, message: "Message sent. I will read it soon." });
}

export default function Contact() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <section className="w-full max-w-3xl border-8 border-white bg-black text-white pixel-frame">
        <div className="flex items-center justify-between bg-white px-4 py-3 text-black">
          <h1 className="text-sm sm:text-base">CONTACT.EXE</h1>
        </div>

        <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[0.9fr_1.4fr]">
          <div className="flex flex-col gap-4 text-xs leading-6 text-gray-300">
            <p className="text-green-500">Send a transmission</p>
            <p>
              Got a project, job opportunity, game idea, or strange little web experiment?
              Send it here and it lands in my inbox.
            </p>
            <p className="text-green-500">Status: online</p>
          </div>

          <Form method="post" className="flex flex-col gap-5">
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <label className="flex flex-col gap-2 text-xs text-green-500">
              Name
              <input
                name="name"
                type="text"
                required
                defaultValue={actionData?.fields?.name}
                className="border-4 border-white bg-black px-3 py-3 text-xs text-white outline-none pixel-frame-sm focus:bg-zinc-950"
              />
            </label>

            <label className="flex flex-col gap-2 text-xs text-green-500">
              Email
              <input
                name="email"
                type="email"
                required
                defaultValue={actionData?.fields?.email}
                className="border-4 border-white bg-black px-3 py-3 text-xs text-white outline-none pixel-frame-sm focus:bg-zinc-950"
              />
            </label>

            <label className="flex flex-col gap-2 text-xs text-green-500">
              Message
              <textarea
                name="message"
                required
                rows={7}
                defaultValue={actionData?.fields?.message}
                className="resize-none border-4 border-white bg-black px-3 py-3 text-xs leading-6 text-white outline-none pixel-frame-sm focus:bg-zinc-950"
              />
            </label>

            {actionData?.message && (
              <p
                className={`border-4 px-3 py-3 text-xs leading-5 ${
                  actionData.ok
                    ? "border-green-500 text-green-500"
                    : "border-red-500 text-red-400"
                }`}
              >
                {actionData.message}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="self-start border-4 border-white bg-white px-4 py-3 text-xs text-black pixel-frame-sm disabled:cursor-wait disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
          </Form>
        </div>
      </section>
    </div>
  );
}
