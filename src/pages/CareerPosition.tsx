import { Button } from "@/components/ui";
import { useSeo } from "@/lib/seo";

const POSITION_TITLE = "Lead Generation & Business Development Specialist";

export default function CareerPositionPage() {
  useSeo(
    `${POSITION_TITLE} — Careers`,
    "Join ZERVV as a Lead Generation & Business Development Specialist. Review the role details and apply today.",
  );
  return (
    <section className="min-h-[100svh] bg-deep pb-20 pt-28 text-white sm:pt-32">
      <div className="mx-auto max-w-[1080px] px-4 sm:px-8 lg:px-10">
        <article className="rounded-2xl bg-[#0c3037] p-6 sm:rounded-[26px] sm:p-8 lg:p-10">
          <p className="mb-3 mt-2 text-xs font-bold uppercase tracking-[0.16em] text-volt">We&apos;re Hiring</p>
          <h1 className="mt-0 text-[clamp(2rem,4vw,3rem)] font-semibold leading-tight tracking-[-0.04em]">
            {POSITION_TITLE}
          </h1>
          <div className="mt-5 h-px bg-white/20" />
          <p className="mt-8 text-base leading-relaxed text-white/90 sm:text-lg">
            Zervv is looking for a proactive, result-driven individual who can generate qualified leads, close deals, and contribute to business growth.
          </p>

          <section className="mt-8">
            <h2 className="text-xl font-medium sm:text-2xl">Key Responsibilities:</h2>
            <ul className="mt-4 list-disc space-y-2 pl-7 text-white/80">
              <li>Generate leads through Upwork, LinkedIn, Fiverr, and outbound outreach.</li>
              <li>Qualify prospects, conduct sales meetings, and prepare proposals.</li>
              <li>Negotiate and close deals to achieve revenue targets.</li>
              <li>Maintain CRM, sales pipeline, and performance reports.</li>
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-medium sm:text-2xl">Requirements:</h2>
            <ul className="mt-4 list-disc space-y-2 pl-7 text-white/80">
              <li>1–2 years of proven experience in Lead Generation and Business Development.</li>
              <li>Excellent English communication and negotiation skills.</li>
              <li>Strong client acquisition and deal-closing abilities.</li>
              <li>Long-term professional commitment.</li>
              <li>Immediate joiners are preferred.</li>
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-medium sm:text-2xl">Job Details:</h2>
            <ul className="mt-4 list-disc space-y-2 pl-7 text-white/80">
              <li><strong className="text-white">Company:</strong> Zervv</li>
              <li><strong className="text-white">Working Hours:</strong> 7:00 PM – 4:00 AM</li>
              <li><strong className="text-white">Job Type:</strong> Full-time, On-site</li>
            </ul>
            <p className="mt-5 text-white/80">Female candidates are encouraged to apply.</p>
            <p className="mt-2 text-white/80">WFH may be offered to female employees after one month of mandatory on-site training.</p>
          </section>

          <div className="mt-9 flex justify-center">
            <Button to={`/careers?s=apply&position=${encodeURIComponent(POSITION_TITLE)}`} variant="volt" icon={false} className="min-w-44 justify-center">
              Apply Now
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}
