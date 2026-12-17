import { useState, type FormEvent } from "react";
import {
  BadgeDollarSign,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Coins,
  Lightbulb,
  MonitorUp,
  ShieldCheck,
  Sparkles,
  Target,
  Upload,
} from "lucide-react";
import { Button, Eyebrow } from "@/components/ui";
import { Logo } from "@/components/Logo";
import { useSeo } from "@/lib/seo";
import { useNav } from "@/lib/router";
import { scrollToId } from "@/lib/scroll";
import { CONTACT, CONTACT_EMAIL_COMPOSE_URL, IMG, TEAM } from "@/data/site";
import { cn } from "@/utils/cn";

const OPEN_POSITION = {
  title: "Lead Generation & Business Development Specialist",
  categories: ["Marketing", "Sales & Business Development"],
};

export function BlogPage() {
  useSeo("ZERVV Blog", "Insights on digital marketing, web design, AI and business growth from ZERVV.");
  return (
    <section className="grain flex min-h-[100svh] items-center overflow-hidden bg-deep text-white">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1440px] px-5 py-32 sm:px-8 lg:px-10">
        <h1 className="mt-6 max-w-3xl text-[clamp(3rem,7vw,6.5rem)] leading-[0.98]">The ZERVV Blog</h1>
        <p className="mt-6 max-w-xl text-lg text-aqua/75">Our latest marketing, AI and growth insights are coming soon.</p>
        <Button to="/contact" variant="volt" className="mt-8">Talk to ZERVV</Button>
      </div>
    </section>
  );
}

export function CareersPage() {
  useSeo("Careers at ZERVV", "Explore opportunities to build smarter strategies and meaningful careers with ZERVV.");
  const { route } = useNav();
  const [applicationStatus, setApplicationStatus] = useState<"idle" | "sending" | "sent" | "error" | "draft">("idle");
  const [applicationError, setApplicationError] = useState("");
  const [resumeName, setResumeName] = useState("");
  const [position, setPosition] = useState(() => route.query.get("position") || "");
  const [positionFilter, setPositionFilter] = useState("All Positions");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [newsletterMessage, setNewsletterMessage] = useState("");
  const hasOpenPosition = positionFilter === "All Positions" || OPEN_POSITION.categories.includes(positionFilter);

  const submitApplication = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const applyingFor = String(data.get("position") || "").trim();
    const linkedin = String(data.get("linkedin") || "").trim();
    const resume = data.get("resume");

    if (!firstName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !applyingFor) {
      setApplicationError("Please complete all required fields and enter a valid email address.");
      setApplicationStatus("error");
      return;
    }
    if (linkedin) {
      try {
        const profileUrl = new URL(/^https?:\/\//i.test(linkedin) ? linkedin : `https://${linkedin}`);
        if (!["http:", "https:"].includes(profileUrl.protocol)) throw new Error("Invalid profile URL");
      } catch {
        setApplicationError("Please enter a valid LinkedIn profile URL.");
        setApplicationStatus("error");
        return;
      }
    }
    if (!(resume instanceof File) || resume.size === 0) {
      setApplicationError("Please select your CV or resume.");
      setApplicationStatus("error");
      return;
    }

    if (resume.size > 10 * 1024 * 1024) {
      setApplicationError("Your CV must be 10 MB or smaller.");
      setApplicationStatus("error");
      return;
    }
    if (!/\.(pdf|doc|docx|odt|rtf|txt)$/i.test(resume.name)) {
      setApplicationError("Please upload a PDF, DOC, DOCX, ODT, RTF, or TXT file.");
      setApplicationStatus("error");
      return;
    }

    if (!CONTACT.formEndpoint) {
      setApplicationError("");
      setApplicationStatus("draft");
      const subject = `ZERVV application: ${applyingFor} — ${firstName}`;
      const body = `First name: ${firstName}\nDesired position: ${applyingFor}\nLinkedIn: ${linkedin || "Not provided"}\nEmail: ${email}\n\nPlease attach the selected CV (${resume.name}) before sending.`;
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setApplicationStatus("sending");
    setApplicationError("");
    try {
      const response = await fetch(CONTACT.formEndpoint, { method: "POST", body: data });
      if (!response.ok) throw new Error("Submission failed");
      setApplicationStatus("sent");
      form.reset();
      setResumeName("");
      setPosition("");
    } catch {
      setApplicationStatus("error");
      setApplicationError("We couldn't send your application. Please try again or email our team directly.");
    }
  };

  const submitNewsletter = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("newsletterEmail") || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNewsletterStatus("error");
      setNewsletterMessage("Please enter a valid email address.");
      return;
    }
    setNewsletterStatus("sending");
    setNewsletterMessage("");
    try {
      if (!CONTACT.formEndpoint) {
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("ZERVV newsletter subscription")}&body=${encodeURIComponent(`Please add ${email} to ZERVV updates.`)}`;
        setNewsletterStatus("idle");
        setNewsletterMessage("Your email app has been opened to confirm your subscription.");
        return;
      }
      const response = await fetch(CONTACT.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email }),
      });
      if (!response.ok) throw new Error("Subscription failed");
      setNewsletterStatus("sent");
      setNewsletterMessage("You’re subscribed to ZERVV updates.");
      form.reset();
    } catch {
      setNewsletterStatus("error");
      setNewsletterMessage("We couldn't subscribe you right now. Please try again.");
    }
  };
  return (
    <>
      <section className="career-hero grain relative isolate overflow-hidden bg-deep text-white">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="career-hero-glow absolute left-1/2 top-12 h-[520px] w-[780px] -translate-x-1/2 rounded-full blur-[110px]" aria-hidden="true" />

        <div className="career-hero-content relative mx-auto flex max-w-[1440px] flex-col items-center px-5 pb-0 pt-28 text-center sm:px-8 sm:pt-32 lg:px-10">
          <span className="career-pill reveal">CAREERS AT ZERVV</span>
          <h1 className="career-hero-title reveal mt-7 max-w-[1050px] font-semibold leading-[0.98] tracking-[-0.055em]">
            Become a Part of the<br /><span>ZERVV Team</span>
          </h1>
          <p className="career-hero-description reveal mt-7 max-w-[1000px] leading-[1.65] text-white/70 sm:mt-8">
            Are you curious, creative and passionate about building meaningful digital experiences? At ZERVV, we bring together
            ambitious minds, creative thinkers and problem-solvers to help businesses grow. Join our team and be part of something bigger.
          </p>
          <span className="career-hero-rule mt-10" aria-hidden="true" />
        </div>

      </section>

      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="career-values-layout mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[.78fr_1.22fr] lg:items-start lg:gap-16 lg:px-10">
          <div>
            <h2 className="career-values-title mt-5 max-w-[620px] leading-[1.03] tracking-[-0.045em]">
              The Values Behind <span className="accent-mark">Our Work</span>
            </h2>
          </div>
          <div className="career-values-grid grid sm:grid-cols-2">
            {[
              [Lightbulb, "Driven by Innovation", "We embrace new ideas, creative thinking and emerging technologies."],
              [ShieldCheck, "Built on Trust", "We believe in transparent communication, strong relationships and accountability."],
              [Target, "Focused on Outcomes", "Collaborating closely with our clients to achieve meaningful and measurable outcomes."],
              [Sparkles, "Committed to Excellence", "We maintain high standards of creativity, quality and professional delivery."],
            ].map(([Icon, title, text]) => {
              const ValueIcon = Icon as typeof Lightbulb;
              return (
                <article key={String(title)} className="career-value-card group py-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 sm:px-6 sm:py-7" data-fade>
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-[#f0f8c7] text-ink transition-colors duration-500 group-hover:bg-volt">
                    <ValueIcon size={26} strokeWidth={1.8} />
                  </span>
                  <h3 className="career-value-title mt-4 font-semibold leading-tight">{String(title)}</h3>
                  <p className="career-value-description mt-2 max-w-md leading-snug text-deep/75">{String(text)}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="grain overflow-hidden bg-ink py-20 text-white sm:py-28">
        <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[.78fr_1.22fr] lg:items-start lg:gap-16 lg:px-10">
          <div>
            <h2 className="career-process-heading max-w-xl leading-[1] tracking-[-0.04em]">
              How We Bring Great People Together
            </h2>
            <p className="career-process-intro mt-5 max-w-lg leading-relaxed text-aqua/70">
              Here&apos;s a quick breakdown of what to expect. From your application to the final decision, we aim to make the process smooth and transparent.
            </p>
            <div className="mt-8" aria-label="ZERVV">
              <Logo className="w-36 sm:w-40" />
            </div>
          </div>
          <ol className="career-process-list space-y-4">
            {[
              ["Application Submission", "Submit your resume, portfolio and relevant information."],
              ["Initial Screening", "Our team reviews your experience, skills and suitability."],
              ["Skills Assessment", "Depending on the role, complete a practical assessment."],
              ["Team Interview", "Meet the relevant team members and discuss expectations."],
              ["Final Decision", "Successful candidates receive further communication and next steps."],
            ].map(([title, text], index) => (
              <li key={title} className="career-process-card group flex items-start gap-4 rounded-xl border border-white/[0.06] bg-white/[0.055] p-5 transition-[transform,background-color,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-volt/20 hover:bg-white/[0.085] hover:shadow-[0_16px_40px_-24px_rgba(31,230,7,0.25)] sm:gap-5 sm:p-6" data-fade>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-volt text-base font-semibold text-ink transition-transform duration-500 group-hover:scale-105 sm:h-12 sm:w-12 sm:text-lg">
                  {index + 1}
                </span>
                <div className="pt-0.5">
                  <h3 className="career-process-card-title font-semibold leading-tight">{title}</h3>
                  <p className="career-process-card-description mt-2 max-w-2xl leading-relaxed text-aqua/65">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-[1fr_.95fr] lg:items-center lg:gap-16">
            <div>
              <h2 className="career-benefits-title max-w-2xl leading-[1.04] tracking-[-0.04em]">
                Benefits &amp; Perks that <span className="accent-mark">speak volumes.</span>
              </h2>
              <p className="career-benefits-intro mt-5 max-w-2xl leading-relaxed text-deep/75">
                Great work starts with people who feel trusted to contribute. At ZERVV, we value collaboration, thoughtful ideas and meaningful work that helps our team and clients move forward.
              </p>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-deep/80 sm:text-base">
                {[
                  "Work alongside a collaborative team.",
                  "Contribute to meaningful client projects.",
                  "Build skills through hands-on experience.",
                  "Bring ideas and ownership to the work.",
                ].map((text) => (
                  <li key={text} className="flex gap-3">
                    <span className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-volt" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="career-benefits-image overflow-hidden rounded-[26px] bg-deep" data-img-reveal>
              <img src={IMG.team} alt="Team members collaborating at work" className="h-[380px] w-full object-cover sm:h-[500px]" loading="lazy" />
            </div>
          </div>
          <div className="career-benefit-highlights mt-14 grid gap-8 border-t border-ink/15 pt-8 md:grid-cols-3">
            {[
              [BadgeDollarSign, "Competitive Salary", "Market-rate salaries reviewed annually, with performance-based bonuses and equity participation for senior roles."],
              [MonitorUp, "Remote Friendly", "Flexible working hours built around delivery, not attendance, with an office in Innovista Chenab, DHA Multan."],
              [Coins, "Annual Bonus", "Employer-matched retirement contributions and long-term savings support help you plan for the future."],
            ].map(([Icon, title, text]) => {
              const HighlightIcon = Icon as typeof BadgeDollarSign;
              return (
                <article key={String(title)} className="career-benefit-highlight group flex gap-4 transition-transform duration-500 hover:-translate-y-1" data-fade>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#e4f8d8] text-deep transition-colors duration-300 group-hover:bg-volt">
                    <HighlightIcon size={20} />
                  </span>
                  <div className="career-benefit-highlight-copy">
                    <h3 className="text-[1.25rem] font-semibold leading-tight">{String(title)}</h3>
                    <p className="mt-2 text-base leading-relaxed text-deep/75">{String(text)}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="apply" className="career-application-section grain py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-10">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="career-application-heading mt-4 leading-[1.05] tracking-[-0.04em]">Ready to Join Us?</h2>
            <p className="career-application-intro mt-5 max-w-md leading-relaxed text-aqua/70">
              We’d love to hear from you! Whether you see the perfect role listed or just want to introduce yourself, send us your details and we’ll be in touch.
            </p>
          </div>

          <div className="career-application-card rounded-2xl border border-white/[0.07] p-5 sm:p-8 lg:p-10">
            {applicationStatus === "sent" ? (
              <div className="flex min-h-[420px] flex-col items-start justify-center">
                <CheckCircle2 className="h-14 w-14 text-volt" />
                <h3 className="mt-5 text-4xl">Application received.</h3>
                <p className="mt-3 max-w-md text-aqua/70">Thank you. The ZERVV team will review your submission and get in touch if it matches an opportunity.</p>
                <button type="button" className="mt-8 rounded-full bg-volt px-6 py-3 font-semibold text-ink" onClick={() => setApplicationStatus("idle")}>Send another application</button>
              </div>
            ) : (
              <form onSubmit={submitApplication} noValidate>
                <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-aqua/85">
                    First Name *
                    <input
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      required
                      placeholder="Enter your first name"
                      className="career-application-input mt-2 w-full rounded-md border border-white/[0.08] px-4 py-3 text-white outline-none transition-colors placeholder:text-white/40 focus:border-volt"
                    />
                  </label>
                  <label className="block text-sm font-medium text-aqua/85">
                    Desired Position *
                    <input
                      name="position"
                      type="text"
                      value={position}
                      onChange={(event) => setPosition(event.target.value)}
                      autoComplete="organization-title"
                      required
                      placeholder="e.g. Sales Manager"
                      className="career-application-input mt-2 w-full rounded-md border border-white/[0.08] px-4 py-3 text-white outline-none transition-colors placeholder:text-white/40 focus:border-volt"
                    />
                  </label>
                  <label className="block text-sm font-medium text-aqua/85">
                    LinkedIn URL (Optional)
                    <input
                      name="linkedin"
                      type="url"
                      autoComplete="url"
                      placeholder="e.g. linkedin.com/in/yourname"
                      className="career-application-input mt-2 w-full rounded-md border border-white/[0.08] px-4 py-3 text-white outline-none transition-colors placeholder:text-white/40 focus:border-volt"
                    />
                  </label>
                  <label className="block text-sm font-medium text-aqua/85">
                    Email Address *
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="Enter your email address"
                      className="career-application-input mt-2 w-full rounded-md border border-white/[0.08] px-4 py-3 text-white outline-none transition-colors placeholder:text-white/40 focus:border-volt"
                    />
                  </label>
                  <label className="career-resume-upload sm:col-span-2">
                    <span className="sr-only">Upload CV</span>
                    <span className="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-white/30 bg-black/25 px-5 text-center text-white transition-colors hover:border-volt">
                      <span className="text-base font-semibold"><Upload size={16} className="mr-1 inline" />{resumeName || "Upload CV"}</span>
                      <span className="mt-2 text-sm text-white/65">Max 10 MB · PDF, DOC, DOCX, ODT, RTF, TXT</span>
                    </span>
                    <input
                      name="resume"
                      type="file"
                      accept=".pdf,.doc,.docx,.odt,.rtf,.txt"
                      required
                      className="sr-only"
                      onChange={(event) => setResumeName(event.target.files?.[0]?.name || "")}
                    />
                  </label>
                </div>
                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={applicationStatus === "sending"}
                    className="career-application-submit w-full rounded-md bg-volt px-5 py-3.5 font-semibold text-ink disabled:cursor-wait disabled:opacity-70"
                  >
                    {applicationStatus === "sending" ? "Sending…" : "Send Application"}
                  </button>
                </div>
                {applicationStatus === "error" && (
                  <p className="mt-5 text-sm text-white">
                    {applicationError}{" "}
                    <a href={CONTACT_EMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer" className="cursor-pointer underline text-volt">Email ZERVV</a>
                  </p>
                )}
                {applicationStatus === "draft" && (
                  <p className="mt-5 text-sm text-aqua/75">
                    Your email draft is open. Please attach the selected CV and send it to complete your application.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <section id="open-roles" className="scroll-mt-24 bg-white py-20 text-ink sm:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <h2 className="text-center text-[clamp(2.5rem,4.3vw,3.75rem)] font-semibold leading-tight tracking-[-0.04em]">
            Open Positions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-base text-deep/65 sm:text-lg">
            Find the opportunity that matches your skills, interests and ambitions.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8">
            <nav className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0" aria-label="Position categories">
              {["All Positions", "Marketing", "Creative", "Technology", "Sales & Business Development", "Operations"].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={positionFilter === filter}
                  onClick={() => setPositionFilter(filter)}
                  className={cn(
                    "shrink-0 border-b-2 px-4 py-3 text-left text-sm font-medium transition-colors lg:block lg:w-full lg:border-b-0 lg:border-l-4",
                    positionFilter === filter
                      ? "border-volt bg-white text-ink shadow-sm lg:border-l-volt"
                      : "border-transparent text-deep/70 hover:bg-white hover:text-ink lg:hover:border-ink/15",
                  )}
                >
                  {filter}
                </button>
              ))}
            </nav>

            {hasOpenPosition ? (
              <article className="career-open-roles-empty rounded-xl bg-white p-6 shadow-[0_12px_35px_-25px_rgba(9,34,40,0.28)] sm:p-8 lg:p-9" data-fade>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="career-role-meta">100% On-site</span>
                    <span className="career-role-meta">Full Time</span>
                    <span className="career-role-meta">Multan</span>
                  </div>
                  <h3 className="mt-5 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight">
                    {OPEN_POSITION.title}
                  </h3>
                  <p className="mt-3 max-w-3xl leading-relaxed text-deep/70">
                    Join ZERVV and help build our pipeline through thoughtful lead generation and business development.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-deep/65">
                    1–2 years of experience · 7:00 PM–4:00 AM · Immediate joiners preferred.
                  </p>
                </div>
                <div className="mt-8 flex justify-end">
                  <Button to="/careers/lead-generation-business-development-specialist" variant="volt" className="career-see-positions">
                    See positions
                  </Button>
                </div>
              </article>
            ) : (
              <article className="career-open-roles-empty flex min-h-[310px] flex-col justify-between rounded-xl bg-white p-6 shadow-[0_12px_35px_-25px_rgba(9,34,40,0.28)] sm:p-8 lg:p-9" data-fade>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="career-role-meta">General application</span>
                    <span className="career-role-meta">ZERVV</span>
                  </div>
                  <h3 className="mt-5 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-tight">
                    No current {positionFilter} openings
                  </h3>
                  <p className="mt-3 max-w-3xl leading-relaxed text-deep/70">
                    We don&apos;t have a published vacancy in this category right now, but we&apos;re always happy to hear from talented people. Send us a general application and tell us how you could contribute to ZERVV.
                  </p>
                </div>
                <div className="mt-8 flex justify-end">
                  <Button
                    variant="volt"
                    onClick={() => {
                      setPosition("General application");
                      scrollToId("apply");
                    }}
                  >
                    Submit Your CV
                  </Button>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="bg-ink py-12 text-white sm:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-deep px-6 py-10 sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="absolute -right-24 -top-28 h-64 w-64 rounded-full bg-volt/10 blur-[70px]" aria-hidden="true" />
            <div className="relative max-w-xl">
              <Eyebrow light>ZERVV updates</Eyebrow>
              <h2 className="mt-4 text-[clamp(2rem,4vw,3.75rem)] leading-[1.05]">Stay Connected with ZERVV</h2>
              <p className="mt-4 text-aqua/65">Get updates about our team, opportunities, company news and the latest developments at ZERVV.</p>
            </div>
            <form onSubmit={submitNewsletter} noValidate className="relative mt-7 flex w-full max-w-xl flex-col gap-3 sm:flex-row lg:mt-0">
              <label className="sr-only" htmlFor="newsletterEmail">Email address</label>
              <input
                id="newsletterEmail"
                name="newsletterEmail"
                type="email"
                required
                placeholder="Email address"
                className="h-14 min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.08] px-5 text-white outline-none placeholder:text-aqua/45 focus:border-volt"
              />
              <Button type="submit" variant="volt" disabled={newsletterStatus === "sending"} className="h-14 shrink-0">
                {newsletterStatus === "sending" ? "Subscribing…" : "Subscribe"}
              </Button>
              {newsletterMessage && (
                <p className={cn("absolute left-2 top-full mt-2 text-sm", newsletterStatus === "error" ? "text-white" : "text-volt")}>
                  {newsletterMessage}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
