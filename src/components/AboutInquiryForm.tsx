import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitForm } from "@/lib/formSubmission";

type Fields = {
  name: string;
  email: string;
  company: string;
  phone: string;
  website: string;
};

const EMPTY: Fields = {
  name: "",
  email: "",
  company: "",
  phone: "",
  website: "",
};

export function AboutInquiryForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const submitting = useRef(false);

  const update = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    if (error) setError("");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting.current) return;

    const phoneDigits = fields.phone.replace(/\D/g, "");
    if (
      !fields.name.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) ||
      !fields.company.trim() ||
      phoneDigits.length < 7
    ) {
      setError("Please complete all required fields with a valid email and phone number.");
      return;
    }

    submitting.current = true;
    setStatus("sending");
    setError("");
    try {
      await submitForm({
        formType: "contact",
        fullName: fields.name.trim(),
        email: fields.email.trim(),
        company: fields.company.trim(),
        phone: fields.phone.trim(),
        website: fields.website.trim(),
      });
      setFields(EMPTY);
      setStatus("sent");
    } catch (submissionError) {
      setStatus("idle");
      setError(submissionError instanceof Error ? submissionError.message : "Unable to submit your inquiry. Please try again.");
    } finally {
      submitting.current = false;
    }
  };

  return (
    <section id="about-inquiry" className="scroll-mt-24 bg-ink px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-10">
      <div className="mx-auto max-w-[900px] rounded-[28px] border border-aqua/15 bg-deep p-6 sm:p-10">
        {status === "sent" ? (
          <div className="flex min-h-[420px] flex-col items-center justify-center text-center" role="status">
            <CheckCircle2 className="h-14 w-14 text-volt" />
            <h2 className="mt-6 font-display text-3xl sm:text-4xl">Thanks for reaching out.</h2>
            <p className="mt-3 max-w-md text-aqua/75">Your inquiry has been sent. Our team will be in touch soon.</p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-7 font-medium text-volt underline underline-offset-4">
              Send another inquiry
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <span className="inline-flex rounded-full bg-volt/10 px-3 py-1 font-label text-[0.62rem] font-semibold tracking-[0.12em] text-volt">
              LET&apos;S WORK TOGETHER
            </span>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Let&apos;s Build Something Great.</h2>
            <p className="mt-2 text-sm leading-relaxed text-aqua/75 sm:text-base">Tell us about your business, your goals, and how we can help you grow.</p>

            <div className="my-7 border-t border-white/10" />
            <fieldset>
              <legend className="font-display text-lg">Your Details</legend>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <TextField label="Full Name *" value={fields.name} onChange={(value) => update("name", value)} placeholder="Enter your full name" autoComplete="name" required />
                <TextField label="Work Email *" type="email" value={fields.email} onChange={(value) => update("email", value)} placeholder="you@company.com" autoComplete="email" required />
                <TextField label="Company Name *" value={fields.company} onChange={(value) => update("company", value)} placeholder="Your company name" autoComplete="organization" required />
                <TextField label="Phone Number *" type="tel" value={fields.phone} onChange={(value) => update("phone", value)} placeholder="+1 555 000 0000" autoComplete="tel" required />
                <div className="sm:col-span-2">
                  <TextField label="Website URL" type="url" value={fields.website} onChange={(value) => update("website", value)} placeholder="https://yourwebsite.com" />
                </div>
              </div>
            </fieldset>

            {error && (
              <p className="mt-5 rounded-xl border border-red-300/20 bg-red-300/10 px-4 py-3 text-sm font-medium text-red-100" role="alert">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-volt px-5 py-3.5 font-semibold text-ink transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white disabled:cursor-wait disabled:opacity-60"
            >
              {status === "sending" ? "Sending inquiry…" : "Submit inquiry details"} <span aria-hidden="true">→</span>
            </button>
            <p className="mt-4 text-center text-xs leading-relaxed text-aqua/55">
              By submitting this form, you agree that ZERVV may contact you about your inquiry.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  const id = `about-inquiry-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        className="w-full rounded-full border border-aqua/20 bg-ink px-5 py-3.5 text-sm text-white outline-none placeholder:text-aqua/55 transition-colors focus:border-volt focus:ring-2 focus:ring-volt/10"
      />
    </div>
  );
}
