"use client";
import { useState } from "react";

export default function ContactForm({ whatsapp }: { whatsapp: string }) {
  const [name, setName] = useState("");
  const [type, setType] = useState("موقع / منصة ويب");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("بيتبعت…");
    try {
      await fetch("/api/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, type, message }),
      });
    } catch { /* WhatsApp still opens */ }
    const text = encodeURIComponent(`أهلاً عبدالرحمن، أنا ${name}\nنوع المشروع: ${type}\n${message}`);
    window.open(`https://wa.me/${whatsapp}?text=${text}`, "_blank");
    setStatus("اتسجلت رسالتك واتفتح واتساب ✓");
  }
  return (
    <form className="contact" onSubmit={submit}>
      <label>اسمك
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك" />
      </label>
      <label>نوع المشروع
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option>موقع / منصة ويب</option>
          <option>نظام إدارة</option>
          <option>API / قاعدة بيانات</option>
          <option>أتمتة / تطبيق</option>
          <option>حاجة تانية</option>
        </select>
      </label>
      <label>رسالتك
        <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="احكيلي عن مشروعك…" />
      </label>
      <button className="btn" type="submit">ابعت الرسالة</button>
      {status && <p className="accent">{status}</p>}
    </form>
  );
}
