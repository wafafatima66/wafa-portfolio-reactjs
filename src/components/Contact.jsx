import { useState } from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { API_URL } from "../utils/api";

const EMAIL = "fatima.amir.dev@gmail.com";

const field =
  "w-full rounded-2xl bg-white px-4 py-3.5 text-[0.95rem] shadow-[0_0_0_1px_rgba(31,33,33,0.14)] outline-none transition-shadow placeholder:text-[#1f2121]/35 focus:shadow-[0_0_0_2px_#ff5a1f]";

const Contact = () => {
  const [status, setStatus] = useState({ ok: false, error: null });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ ok: false, error: null });
    setSending(true);
    const formEl = e.currentTarget;
    const data = new FormData(formEl);

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject") || "",
          message: data.get("message"),
          // Honeypot: real visitors never see or fill this, bots usually do.
          website: data.get("website") || "",
        }),
      });
      let json = null;
      try {
        json = await res.json();
      } catch {
        json = null;
      }
      if (res.ok) {
        setStatus({ ok: true, error: null });
        formEl.reset();
      } else {
        // Laravel validation errors arrive as { message, errors: { field: [..] } }.
        const firstField = json?.errors ? Object.values(json.errors)[0]?.[0] : null;
        setStatus({
          ok: false,
          error: firstField || json?.message || "The message could not be sent. Please try again or email directly.",
        });
      }
    } catch {
      setStatus({ ok: false, error: "The connection failed. Please try again or email directly." });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <p className="label mb-6">Contact</p>
        <h1 className="f-thin text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.98]">
          Let&apos;s <span className="f-serif">talk.</span>
        </h1>
        <p className="mt-8 max-w-[38ch] text-lg leading-relaxed text-[var(--h-muted)]">
          Tell me what you want to build, fix or research. I read every message.
        </p>

        <div className="mt-12 space-y-5 border-t border-black/10 pt-8">
          <div>
            <p className="f-mono text-xs uppercase tracking-widest text-[var(--h-muted)]">Email</p>
            <a href={`mailto:${EMAIL}`} className="mt-1 inline-block break-all text-lg underline decoration-[#ff5a1f]/50 underline-offset-4 hover:text-[#d9480f]">
              {EMAIL}
            </a>
          </div>
          <div className="flex gap-3">
            <a href="https://www.linkedin.com/in/fatimaamir99/" target="_blank" rel="noopener noreferrer" className="pill-glass text-sm">
              <FaLinkedinIn /> LinkedIn
            </a>
            <a href="https://github.com/wafafatima66/" target="_blank" rel="noopener noreferrer" className="pill-glass text-sm">
              <FaGithub /> GitHub
            </a>
          </div>
        </div>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="rounded-[32px] bg-[#f4f3f0] p-6 shadow-[0_0_0_1px_rgba(31,33,33,0.08)] md:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="f-mono mb-2 block text-xs text-[var(--h-muted)]">Name</span>
            <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={field} />
          </label>
          <label className="block">
            <span className="f-mono mb-2 block text-xs text-[var(--h-muted)]">Email</span>
            <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
          </label>
        </div>
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input name="website" type="text" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <label className="mt-4 block">
          <span className="f-mono mb-2 block text-xs text-[var(--h-muted)]">Subject</span>
          <input name="subject" type="text" placeholder="What is this about?" className={field} />
        </label>
        <label className="mt-4 block">
          <span className="f-mono mb-2 block text-xs text-[var(--h-muted)]">Message</span>
          <textarea name="message" required rows={6} placeholder="Tell me about your project" className={`${field} resize-none`} />
        </label>

        <button type="submit" disabled={sending} className="btn-coral mt-6 text-sm font-medium disabled:opacity-60">
          {sending ? "Sending..." : "Send message"} <FaArrowRight className="text-[11px]" />
        </button>

        <div aria-live="polite">
          {status.ok && (
            <p className="mt-5 rounded-2xl bg-[#e8f6ee] px-4 py-3 text-sm text-[#1f7a4a]">Thank you. Your message was sent and I will reply soon.</p>
          )}
          {status.error && <p className="mt-5 rounded-2xl bg-[#fdeceb] px-4 py-3 text-sm text-[#b3261e]">{status.error}</p>}
        </div>
      </motion.form>
    </div>
  );
};

export default Contact;
