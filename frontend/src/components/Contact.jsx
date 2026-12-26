import { useState } from "react";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { profile } from "../data";

const inputCls = "w-full rounded-2xl border border-white/15 bg-black/40 px-5 py-3.5 text-white placeholder:text-white/40 outline-none transition focus:border-brand focus:shadow-[0_0_20px_rgba(255,90,31,.35)]";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const on = (k) => (e) => setF({ ...f, [k]: e.target.value });

  // Sends the message to the backend, which saves it in MongoDB.
  const submit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(f),
      });
      if (res.status === 429) return setStatus("Too many messages. Please try again later.");
      const data = await res.json();
      setStatus(data.msg);
      if (res.ok) setF({ name: "", email: "", message: "" });
    } catch {
      setStatus("Could not reach the server. Please email me instead.");
    } finally {
      setSending(false);
    }
  };

  const links = [
    { I: FaEnvelope, label: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { I: FaLinkedin, label: "LinkedIn", text: "Connect on LinkedIn", href: profile.linkedin },
    { I: FaGithub, label: "GitHub", text: "See my code", href: profile.github },
  ];

  return (
    <section id="connect" className="sec-bg px-6 pb-16 pt-24 md:px-[7%]">
      <div className="mx-auto max-w-[1250px]">
        <SectionTitle title="Let's work together" sub="Have a project or an opportunity in mind? Send me a message." />
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {links.map(({ I, label, text, href }) => (
              <a key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer"
                className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:border-brand/60 hover:shadow-[0_0_30px_rgba(255,90,31,.25)]">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand/15 text-2xl text-brand"><I /></span>
                <span><span className="block text-sm text-muted">{label}</span><span className="break-all font-medium">{text}</span></span>
              </a>
            ))}
          </div>
          <form onSubmit={submit} className="glass space-y-4 rounded-3xl border border-brand/30 p-6 md:p-8">
            <label className="block"><span className="sr-only">Name</span><input required className={inputCls} placeholder="Your name" value={f.name} onChange={on("name")} /></label>
            <label className="block"><span className="sr-only">Email</span><input required type="email" className={inputCls} placeholder="Your email" value={f.email} onChange={on("email")} /></label>
            <label className="block"><span className="sr-only">Message</span><textarea required rows={5} className={inputCls} placeholder="Your message" value={f.message} onChange={on("message")} /></label>
            <button type="submit" disabled={sending} className="disabled:opacity-60 w-full rounded-full bg-brand py-4 text-lg font-medium transition hover:bg-brand2 hover:shadow-[0_0_30px_rgba(255,90,31,.6)]">{sending ? "Sending..." : "Send message"}</button>
            {status && <p role="status" className="text-center text-brand2">{status}</p>}
          </form>
        </div>
        <p className="mt-16 text-center text-sm text-muted">© {new Date().getFullYear()} Durga. Built with React, Tailwind CSS and Framer Motion.</p>
      </div>
    </section>
  );
}
