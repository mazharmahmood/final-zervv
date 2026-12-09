import { useEffect, useState } from "react";

const FLOWS = [
  {
    name: "Lead and sales",
    steps: [
      "New lead captured",
      "CRM updated and lead scored",
      "Follow-up email sent",
      "Team notified",
    ],
  },
  {
    name: "Operations",
    steps: [
      "Client onboarding started",
      "Documents generated",
      "Invoice sent",
      "Data synced and report scheduled",
    ],
  },
  {
    name: "AI-powered steps",
    steps: [
      "Incoming email read",
      "Enquiry categorised",
      "Call notes summarised",
      "Reply drafted",
    ],
  },
];

export function AIAutomationHeroAnimation() {
  const [flowIndex, setFlowIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCompletedSteps(FLOWS[0].steps.length);
      return;
    }

    const interval = window.setInterval(() => {
      setCompletedSteps((current) => {
        if (current < FLOWS[flowIndex].steps.length) return current + 1;
        setFlowIndex((index) => (index + 1) % FLOWS.length);
        return 0;
      });
    }, 1100);

    return () => window.clearInterval(interval);
  }, [flowIndex]);

  return (
    <div className="ai-automation-flow" role="img" aria-label="AI automation workflow animation">
      <div className="ai-automation-flow-title">{FLOWS[flowIndex].name}</div>
      <ol className="ai-automation-flow-list" aria-hidden="true">
        {FLOWS[flowIndex].steps.map((step, index) => {
          const done = index < completedSteps;
          const running = index === completedSteps && completedSteps < FLOWS[flowIndex].steps.length;
          return (
            <li
              key={`${flowIndex}-${step}`}
              className={`ai-automation-flow-step${done ? " is-done" : ""}${running ? " is-running" : ""}`}
            >
              <span className="ai-automation-flow-marker">{done ? "✓" : ""}</span>
              <span>{step}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
