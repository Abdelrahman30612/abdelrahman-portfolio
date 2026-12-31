"use client";
import { useEffect, useState } from "react";
import { dict, Lang } from "@/lib/i18n";

export default function ContactForm({ whatsapp, lang = "ar" }: { whatsapp: string; lang?: Lang }) {
  const t = dict[lang];
  const [name, setName] = useState("");
  const [typeIdx, setTypeIdx] = useState(0);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [website, setWebsite] = useState(""); // honeypot: humans never see/fill this
  useEffect(() => { setStatus(""); }, [lang]);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(t.formSending);
    const type = t.formTypes[typeIdx];
    try {
      await fetch("/api/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, message, website }),
      });
    } catch { /* WhatsApp still opens */ }
    const text = encodeURIComponent(t.waHello(name, type, message));
    window.open(`https://wa.me/${whatsapp}?text=${text}`, "_blank");
    setStatus(t.formDone);
  }
  return (
    <form className="contact" onSubmit={submit} style={{ position: "relative" }}>
      <label htmlFor="contact-name">{t.formName}
        <input id="contact-name" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.formName} />
      </label>
      <label htmlFor="contact-type">{t.formType}
        <select id="contact-type" name="type" value={typeIdx} onChange={(e) => setTypeIdx(Number(e.target.value))}>
          {t.formTypes.map((x, i) => <option key={x} value={i}>{x}</option>)}
        </select>
      </label>
      <label htmlFor="contact-message">{t.formMessage}
        <textarea id="contact-message" name="message" required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.formMessagePh} />
      </label>
      {/* Honeypot anti-spam field: hidden from humans, bots tend to fill it. */}
      <input type="text" name="website" value={website} tabIndex={-1} autoComplete="off"
        aria-hidden="true" inert onChange={(e) => setWebsite(e.target.value)}
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
      <button className="btn" type="submit">{t.formSend}</button>
      {status && <p className="accent" role="status">{status}</p>}
    </form>
  );
}
