"use client";
import { useEffect, useState } from "react";
import { dict, Lang } from "@/lib/i18n";

export default function ContactForm({ whatsapp, lang = "ar" }: { whatsapp: string; lang?: Lang }) {
  const t = dict[lang];
  const [name, setName] = useState("");
  const [typeIdx, setTypeIdx] = useState(0);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  useEffect(() => { setStatus(""); }, [lang]);
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(t.formSending);
    const type = t.formTypes[typeIdx];
    try {
      await fetch("/api/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, message }),
      });
    } catch { /* WhatsApp still opens */ }
    const text = encodeURIComponent(t.waHello(name, type, message));
    window.open(`https://wa.me/${whatsapp}?text=${text}`, "_blank");
    setStatus(t.formDone);
  }
  return (
    <form className="contact" onSubmit={submit}>
      <label>{t.formName}
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder={t.formName} />
      </label>
      <label>{t.formType}
        <select value={typeIdx} onChange={(e) => setTypeIdx(Number(e.target.value))}>
          {t.formTypes.map((x, i) => <option key={x} value={i}>{x}</option>)}
        </select>
      </label>
      <label>{t.formMessage}
        <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.formMessagePh} />
      </label>
      <button className="btn" type="submit">{t.formSend}</button>
      {status && <p className="accent">{status}</p>}
    </form>
  );
}
