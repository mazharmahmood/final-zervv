import { useEffect, useState } from "react";

const CONVERSATIONS = [
  {
    channel: "Website chat",
    messages: [
      { sender: "customer", text: "Hi, do you offer website design?" },
      { sender: "agent", text: "Yes, we do. Is this for a new site or a redesign?" },
      { sender: "customer", text: "A redesign." },
      { sender: "agent", text: "Great. Would Tuesday at 11 am suit you for a call?" },
      { sender: "customer", text: "Yes please." },
      { sender: "success", text: "✓ Appointment booked" },
    ],
  },
  {
    channel: "WhatsApp",
    messages: [
      { sender: "customer", text: "Are you open right now?" },
      { sender: "agent", text: "I’m here any time. How can I help?" },
      { sender: "customer", text: "I’d like a price for a chatbot." },
      { sender: "agent", text: "Happy to help. Which channels should it cover?" },
      { sender: "customer", text: "Website and Instagram." },
      { sender: "success", text: "✓ Lead saved to CRM" },
    ],
  },
  {
    channel: "Phone call",
    messages: [
      { sender: "customer", text: "I need to speak to someone about billing." },
      { sender: "agent", text: "Of course. May I have your name?" },
      { sender: "customer", text: "It’s Sara." },
      { sender: "agent", text: "Thanks, Sara. Connecting you now." },
      { sender: "success", text: "✓ Call routed" },
    ],
  },
];

type ChatProgress = { channelIndex: number; visibleMessages: number };

export function AIAgentsHeroAnimation() {
  const [progress, setProgress] = useState<ChatProgress>({ channelIndex: 0, visibleMessages: 1 });
  const activeConversation = CONVERSATIONS[progress.channelIndex];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress({ channelIndex: 0, visibleMessages: CONVERSATIONS[0].messages.length });
      return;
    }

    const interval = window.setInterval(() => {
      setProgress((current) => {
        const messages = CONVERSATIONS[current.channelIndex].messages;
        if (current.visibleMessages < messages.length) {
          return { ...current, visibleMessages: current.visibleMessages + 1 };
        }
        return {
          channelIndex: (current.channelIndex + 1) % CONVERSATIONS.length,
          visibleMessages: 1,
        };
      });
    }, 1500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="ai-agents-chat" role="img" aria-label="Animated AI agent conversations across website chat, WhatsApp, and phone">
      <div className="ai-agents-chat-header" aria-hidden="true">
        <span className="ai-agents-channel">{activeConversation.channel}</span>
        <span>Sample chat</span>
      </div>
      <div className="ai-agents-chat-log" aria-hidden="true">
        {activeConversation.messages.slice(0, progress.visibleMessages).map((message, index) => (
          <div
            key={`${progress.channelIndex}-${index}`}
            className={`ai-agents-message ai-agents-message--${message.sender}`}
          >
            {message.text}
          </div>
        ))}
      </div>
    </div>
  );
}
