import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";

const seed = [
  { from: "support", text: "Namaste! How can we help you today?", time: "10:02 AM" },
  { from: "user", text: "Need help with referral earnings", time: "10:03 AM" },
];

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(seed);
  const [draft, setDraft] = useState("");
  const MotionDiv = motion.div;

  const sendMessage = () => {
    if (!draft.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const text = draft.trim();
    setMessages((prev) => [...prev, { from: "user", text, time: now }]);
    setDraft("");
    setTimeout(() => {
      setMessages((prev) => [...prev, { from: "support", text: "Our team is checking this for you.", time: now }]);
    }, 700);
  };

  return (
    <>
      <MotionDiv
        whileHover={{ y: -2 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gradient text-white shadow-premium"
        >
          {open ? <X size={18} /> : <MessageCircle size={18} />}
        </button>
      </MotionDiv>
      {open ? (
        <div className="fixed bottom-24 right-6 z-40 h-[520px] w-[360px] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-premium md:h-[520px]">
          <div className="bg-brand-gradient px-4 py-3 text-sm font-medium text-white">Live Support</div>
          <div className="h-[400px] space-y-3 overflow-y-auto p-3 md:h-[400px]">
            {messages.map((message, index) => (
              <div key={index} className={message.from === "user" ? "text-right" : "text-left"}>
                <div
                  className={
                    message.from === "user"
                      ? "inline-block rounded-2xl rounded-br-md bg-brand-gradient px-3 py-2 text-sm text-white"
                      : "inline-block rounded-2xl rounded-bl-md bg-slate-100 dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-100"
                  }
                >
                  {message.text}
                </div>
                <p className="mt-1 text-[11px] text-slate-500">{message.time}</p>
              </div>
            ))}
          </div>
          <div className="flex gap-2 border-t border-slate-200 dark:border-slate-700 p-3">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => (e.key === "Enter" ? sendMessage() : null)}
              placeholder="Type your message..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm outline-none"
            />
            <button onClick={sendMessage} className="rounded-xl bg-brand-gradient px-3 text-white">
              <Send size={16} />
            </button>
          </div>
        </div>
      ) : null}
      {open ? (
        <div className="fixed inset-0 z-30 md:hidden">
          <div className="absolute inset-0 bg-slate-950/20" onClick={() => setOpen(false)} />
          <div className="absolute inset-0 top-12 rounded-t-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <div className="bg-brand-gradient px-4 py-3 text-sm font-medium text-white">Live Support</div>
            <div className="h-[calc(100%-112px)] space-y-3 overflow-y-auto p-3">
              {messages.map((message, index) => (
                <div key={index} className={message.from === "user" ? "text-right" : "text-left"}>
                  <div
                    className={
                      message.from === "user"
                        ? "inline-block rounded-2xl rounded-br-md bg-brand-gradient px-3 py-2 text-sm text-white"
                        : "inline-block rounded-2xl rounded-bl-md bg-slate-100 dark:bg-slate-800 px-3 py-2 text-sm text-slate-800 dark:text-slate-100"
                    }
                  >
                    {message.text}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">{message.time}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2 border-t border-slate-200 dark:border-slate-700 p-3">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => (e.key === "Enter" ? sendMessage() : null)}
                placeholder="Type your message..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm outline-none"
              />
              <button onClick={sendMessage} className="rounded-xl bg-brand-gradient px-3 text-white">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
