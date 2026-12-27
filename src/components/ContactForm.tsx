"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

const EMPTY = { name: "", email: "", subject: "", message: "" };

const STATUS_TEXT = {
  idle: "",
  sending: "",
  success: "Message sent. I will reply by email.",
  error: "The message did not go through. Try again, or email lalit25jakhar@gmail.com.",
};

export default function ContactForm() {
  const [formData, setFormData] = useState(EMPTY);
  const [status, setStatus] = useState<keyof typeof STATUS_TEXT>("idle");

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((data) => ({ ...data, [name]: value }));
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("https://formspree.io/f/mvgbkjjv", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error(`Form returned ${response.status}`);
      setFormData(EMPTY);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const field = { onChange: handleChange, className: "field__input" };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="contact-name">Your name</label>
        <input {...field} id="contact-name" name="name" autoComplete="name" value={formData.name} required />
      </div>
      <div className="field">
        <label htmlFor="contact-email">Email address</label>
        <input {...field} id="contact-email" name="email" type="email" autoComplete="email" value={formData.email} required />
      </div>
      <div className="field">
        <label htmlFor="contact-subject">Subject (optional)</label>
        <input {...field} id="contact-subject" name="subject" value={formData.subject} />
      </div>
      <div className="field">
        <label htmlFor="contact-message">Your message</label>
        <textarea {...field} id="contact-message" name="message" rows={6} value={formData.message} required />
      </div>
      <button type="submit" className="press" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="form__status" role="status" data-state={status}>
        {STATUS_TEXT[status]}
      </p>
    </form>
  );
}
