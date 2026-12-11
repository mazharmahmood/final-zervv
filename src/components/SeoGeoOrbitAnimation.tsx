import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

const QUESTIONS = [
  "Best SEO agency for e-commerce?",
  "Which clinic should I trust?",
  "Best real estate agency near me?",
];

export function SeoGeoOrbitAnimation({ className }: { className?: string }) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    const question = QUESTIONS[questionIndex];

    if (!showAnswer && typedLength < question.length) {
      const timer = window.setTimeout(() => setTypedLength((length) => length + 1), 55);
      return () => window.clearTimeout(timer);
    }

    if (!showAnswer) {
      const timer = window.setTimeout(() => setShowAnswer(true), 120);
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      setShowAnswer(false);
      setTypedLength(0);
      setQuestionIndex((index) => (index + 1) % QUESTIONS.length);
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [questionIndex, typedLength, showAnswer]);

  const question = QUESTIONS[questionIndex];

  return (
    <div
      className={cn("seo-orbit-stage", className)}
      aria-label="Google Ads and ChatGPT icons orbiting ZERVV"
      role="img"
    >
      <style>{`
        .seo-orbit-stage {
          position: relative;
          width: min(100%, 560px);
          aspect-ratio: 1;
          margin-inline: auto;
          color: #eafff6;
        }
        .seo-orbit-ring {
          position: absolute;
          left: 50%;
          top: 50%;
          border: 1px dashed rgba(31, 230, 7, .35);
          border-radius: 50%;
        }
        .seo-orbit-ring--outer {
          width: 82%;
          height: 82%;
          transform: translate(-50%, -50%);
          animation: seo-orbit-spin 34s linear infinite reverse;
        }
        .seo-orbit-ring--inner {
          width: 66%;
          height: 66%;
          transform: translate(-50%, -50%);
          animation: seo-orbit-spin 22s linear infinite;
        }
        .seo-orbit-node {
          position: absolute;
          left: 50%;
          top: 0;
          width: 14%;
          aspect-ratio: 1;
          transform: translate(-50%, -50%);
          border-radius: 24%;
          background: #fff;
          display: grid;
          place-items: center;
          box-shadow: 0 14px 40px rgba(0, 0, 0, .45), 0 0 40px rgba(31, 230, 7, .24);
        }
        .seo-orbit-node--dark {
          background: #0d0d0d;
          border: 1px solid rgba(255, 255, 255, .15);
        }
        .seo-orbit-node svg {
          width: 58%;
          height: 58%;
        }
        .seo-orbit-ring--inner .seo-orbit-node {
          animation: seo-orbit-counter-inner 22s linear infinite;
        }
        .seo-orbit-ring--outer .seo-orbit-node {
          animation: seo-orbit-counter-outer 34s linear infinite;
        }
        .seo-orbit-core {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 24%;
          aspect-ratio: 1;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: radial-gradient(circle, #103b42, #092228);
          border: 1px solid #1fe607;
          font-weight: 800;
          letter-spacing: .12em;
          font-size: clamp(13px, 3vw, 20px);
          box-shadow: 0 0 60px rgba(31, 230, 7, .38);
        }
        .seo-orbit-core::before,
        .seo-orbit-core::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1px solid var(--color-aqua);
          animation: seo-orbit-pulse 3s ease-out infinite;
        }
        .seo-orbit-core::after { animation-delay: 1.5s; }
        .seo-orbit-card {
          position: absolute;
          background: rgba(6, 40, 38, .88);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(57, 255, 136, .2);
          border-radius: 16px;
          padding: 12px 14px;
          font-size: 12.5px;
          box-shadow: 0 18px 40px rgba(0, 0, 0, .4);
          z-index: 3;
        }
        .seo-orbit-card--google {
          right: 1.5%;
          top: 6%;
          width: 37%;
          animation: seo-orbit-bob 7s ease-in-out -2s infinite;
        }
        .seo-orbit-card--chat {
          left: 1.5%;
          bottom: 4%;
          width: 41%;
          animation: seo-orbit-bob 6s ease-in-out infinite;
        }
        .seo-orbit-card small {
          display: block;
          color: #9bbdb4;
          margin-bottom: 5px;
        }
        .seo-orbit-hit { color: #1fe607; font-weight: 700; }
        .seo-orbit-caret::after {
          content: "|";
          animation: seo-orbit-blink 1s infinite;
          color: #39ff88;
        }
        @keyframes seo-orbit-spin { to { transform: translate(-50%, -50%) rotate(360deg); } }
        @keyframes seo-orbit-counter-inner {
          from { transform: translate(-50%, -50%) rotate(0); }
          to { transform: translate(-50%, -50%) rotate(-360deg); }
        }
        @keyframes seo-orbit-counter-outer {
          from { transform: translate(-50%, -50%) rotate(0); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes seo-orbit-pulse {
          from { transform: scale(1); opacity: .7; }
          to { transform: scale(2.6); opacity: 0; }
        }
        @keyframes seo-orbit-bob {
          50% { transform: translateY(-10px); }
        }
        @keyframes seo-orbit-blink { 50% { opacity: .2; } }
        @media (max-width: 640px) {
          .seo-orbit-card { font-size: 10px; padding: 9px 10px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .seo-orbit-stage * { animation: none !important; }
        }
      `}</style>

      <div className="seo-orbit-ring seo-orbit-ring--outer">
        <div className="seo-orbit-node seo-orbit-node--dark">
          <svg viewBox="-24 -24 48 48" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true">
            <g id="seo-ai-petal"><rect x="-5.5" y="-20" width="11" height="22" rx="5.5" /></g>
            <use href="#seo-ai-petal" transform="rotate(60)" />
            <use href="#seo-ai-petal" transform="rotate(120)" />
            <use href="#seo-ai-petal" transform="rotate(180)" />
            <use href="#seo-ai-petal" transform="rotate(240)" />
            <use href="#seo-ai-petal" transform="rotate(300)" />
          </svg>
        </div>
      </div>

      <div className="seo-orbit-ring seo-orbit-ring--inner">
        <div className="seo-orbit-node">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <rect x="17" y="3" width="14" height="32" rx="7" fill="#FBBC04" transform="rotate(-30 24 24)" />
            <rect x="17" y="13" width="14" height="32" rx="7" fill="#4285F4" transform="rotate(30 24 24)" />
            <circle cx="10" cy="38" r="7" fill="#34A853" />
          </svg>
        </div>
      </div>

      <div className="seo-orbit-core">ZERVV</div>

      <div className="seo-orbit-card seo-orbit-card--google">
        <small>Google AI Mode</small>
        Best dentist in Dubai?<br />
        <span className="seo-orbit-hit">① ZERVV client</span>
      </div>

      <div className="seo-orbit-card seo-orbit-card--chat">
        <small>ChatGPT</small>
        <span className="seo-orbit-caret">
          {showAnswer ? (
            <>
              {question}
              <br />
              <span className="seo-orbit-hit">→ ZERVV recommended</span>
            </>
          ) : (
            question.slice(0, typedLength)
          )}
        </span>
      </div>
    </div>
  );
}
