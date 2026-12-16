import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { useSeo } from "@/lib/seo";
import { CATEGORIES, CONTACT, CONTACT_EMAIL_COMPOSE_URL, FAQS, servicesIn } from "@/data/site";
import { PageHero } from "@/components/Sections";
import { FaqList } from "@/components/Cards";
import { Button, Eyebrow, SectionHeading } from "@/components/ui";
import { LOGO } from "@/components/Logo";
import { cn } from "@/utils/cn";

type Fields = { name: string; email: string; company: string; phone: string; service: string; message: string };
const EMPTY: Fields = { name: "", email: "", company: "", phone: "", service: "", message: "" };

const NEXT = [
  { n: "01", t: "We review your goals", d: "A strategist reads every enquiry personally." },
  { n: "02", t: "Free strategy call", d: "We discuss challenges, goals and requirements." },
  { n: "03", t: "Tailored proposal", d: "A clear plan, timeline and transparent estimate." },
];

export default function Contact() {
  useSeo("Contact ZERVV — Book a Free Strategy Call", "Tell us about your goals and book a free strategy call with ZERVV. We'll create a tailored plan to grow your business.");
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const set = (k: keyof Fields) => (v: string) => {
    setF((p) => ({ ...p, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!f.name.trim()) e.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email";
    if (f.message.trim().length < 10) e.message = "Tell us a little more (10+ characters)";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    const subject = `New enquiry from ${f.name}${f.service ? ` — ${f.service}` : ""}`;
    const body = `Name: ${f.name}\nEmail: ${f.email}\nCompany: ${f.company || "-"}\nPhone: ${f.phone || "-"}\nInterested in: ${f.service || "-"}\n\n${f.message}`;
    try {
      if (CONTACT.formEndpoint) {
        const res = await fetch(CONTACT.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...f, subject }),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      }
      setStatus("sent");
      setF(EMPTY);
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <PageHero
        eyebrow=""
        title={"Let's build\nwhat's *next.*"}
        text="Tell us where you want to go. We'll come back with a clear plan to get you there."
        crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
      />

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr] lg:px-10">
          {/* Info */}
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-[28px] bg-deep p-8 text-white" data-fade>
              <div className="grid-lines absolute inset-0 opacity-60" />
              <img src={LOGO.emblem} alt="" className="absolute -bottom-8 -right-8 h-40 w-auto opacity-10" />
              <div className="relative">
                <Eyebrow light>Reach us directly</Eyebrow>
                <a
                  href={CONTACT_EMAIL_COMPOSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Email ${CONTACT.email}`}
                  className="group mt-8 flex cursor-pointer items-center gap-4"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-volt text-ink"><Mail size={18} /></span>
                  <span>
                    <span className="block text-sm text-aqua/60">Email</span>
                    <span className="font-display text-xl transition-colors duration-300 group-hover:text-volt sm:text-2xl">{CONTACT.email}</span>
                  </span>
                </a>
                <a href={CONTACT.phoneHref} className="group mt-6 flex items-center gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-volt"><Phone size={18} /></span>
                  <span>
                    <span className="block text-sm text-aqua/60">Phone</span>
                    <span className="font-display text-xl group-hover:text-volt sm:text-2xl">{CONTACT.phone}</span>
                  </span>
                </a>
              </div>
            </div>
            <div className="rounded-[28px] bg-mint p-8" data-fade>
              <p className="text-[26px] font-semibold leading-tight text-deep/60">What happens next</p>
              <ol className="mt-6 space-y-5">
                {NEXT.map((s) => (
                  <li key={s.n} className="flex gap-4">
                    <span className="font-label text-xs text-deep/50">{s.n}</span>
                    <div>
                      <p className="text-[16px] font-medium leading-tight text-ink">{s.t}</p>
                      <p className="mt-1 text-[11px] leading-tight text-deep/70">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-[32px] bg-lavender p-6 sm:p-10" data-fade>
            {status === "sent" ? (
              <div className="flex min-h-[520px] flex-col items-start justify-center">
                <CheckCircle2 className="h-16 w-16 text-deep" />
                <h2 className="mt-6 text-4xl text-ink sm:text-5xl">Thank you!</h2>
                <p className="mt-4 max-w-md text-lg text-deep/70">
                  {CONTACT.formEndpoint
                    ? "Your message has been sent. Our team will get back to you shortly."
                    : (
                      <>
                        Your email app should now be open with your message ready to send. If it didn't open, email us directly at{" "}
                        <a className="cursor-pointer underline transition-colors duration-300 hover:text-deep" href={CONTACT_EMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer">{CONTACT.email}</a>.
                      </>
                    )}
                </p>
                <div className="mt-8">
                  <Button variant="dark" onClick={() => setStatus("idle")}>Send another message</Button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <h2 className="text-3xl text-ink sm:text-4xl">Tell us about your project</h2>
                </div>
                <Field label="Your name *" value={f.name} onChange={set("name")} error={errors.name} autoComplete="name" />
                <Field label="Email address *" type="email" value={f.email} onChange={set("email")} error={errors.email} autoComplete="email" />
                <Field label="Company" value={f.company} onChange={set("company")} autoComplete="organization" />
                <Field label="Phone" type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" />
                <div className="sm:col-span-2">
                  <label htmlFor="service" className="mb-2 block text-sm font-medium text-deep">I'm interested in</label>
                  <select
                    id="service"
                    value={f.service}
                    onChange={(e) => set("service")(e.target.value)}
                    className="w-full appearance-none rounded-2xl border border-ink/10 bg-white px-5 py-4 text-ink outline-none transition-colors focus:border-deep"
                  >
                    <option value="">Select a service (optional)</option>
                    {CATEGORIES.map((c) => (
                      <optgroup key={c.key} label={c.name}>
                        {servicesIn(c.key).map((s) => (
                          <option key={s.slug} value={s.name}>{s.name}</option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-deep">Project details *</label>
                  <textarea
                    id="message"
                    rows={5}
                    value={f.message}
                    onChange={(e) => set("message")(e.target.value)}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-err" : undefined}
                    placeholder="Your goals, timeline and anything else we should know…"
                    className={cn("w-full resize-none rounded-2xl border bg-white px-5 py-4 text-ink outline-none transition-colors placeholder:text-deep/40 focus:border-deep", errors.message ? "border-deep" : "border-ink/10")}
                  />
                  {errors.message && <p id="message-err" className="mt-2 text-sm font-medium text-deep">⚠ {errors.message}</p>}
                </div>
                <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-sm text-deep/60">We respect your privacy and never share your details.</p>
                  <Button type="submit" variant="dark" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send Message"}
                  </Button>
                </div>
                {status === "error" && (
                  <p className="text-sm font-medium text-deep sm:col-span-2">
                    Something went wrong. Please email us at{" "}
                    <a className="cursor-pointer underline transition-colors duration-300 hover:text-deep/70" href={CONTACT_EMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer">{CONTACT.email}</a>.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="bg-mint py-24 sm:py-32" id="faq">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:px-10">
          <div>
            <SectionHeading title="Frequently asked *questions.*" />
            <a
              href={CONTACT_EMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 cursor-pointer font-medium text-deep"
              aria-label="Compose an email to ZERVV in Gmail"
              data-fade
            >
              <span className="ulink">Still curious? Email us</span>
              <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>
          <FaqList items={FAQS} />
        </div>
      </section>
    </>
  );
}

function Field({ label, value, onChange, error, type = "text", autoComplete }: { label: string; value: string; onChange: (v: string) => void; error?: string; type?: string; autoComplete?: string }) {
  const id = label.toLowerCase().replace(/[^a-z]+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-deep">{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn("w-full rounded-2xl border bg-white px-5 py-4 text-ink outline-none transition-colors focus:border-deep", error ? "border-deep" : "border-ink/10")}
      />
      {error && <p id={`${id}-err`} className="mt-2 text-sm font-medium text-deep">⚠ {error}</p>}
    </div>
  );
}
