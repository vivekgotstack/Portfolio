"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Check, LoaderCircle, Undo2 } from "lucide-react";
import { useMessageReactions } from "@/hooks/use-message-reactions";
import { MessageReply } from "./message-reply";

type ContactStatus = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<ContactStatus>("idle");
  const { reply, messageProps, undo, reset } = useMessageReactions();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");

    try {
      const response = await fetch("https://formsubmit.co/ajax/vivekgotstack@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || ""),
          email: String(data.get("email") || ""),
          message: String(data.get("message") || ""),
          _subject: `Portfolio message from ${String(data.get("name") || "a visitor")}`,
          _template: "table",
          _captcha: "false",
          _honey: String(data.get("_honey") || ""),
          _url: window.location.href,
        }),
      });
      const result = await response.json();
      if (!response.ok || result.success === false || result.success === "false") {
        throw new Error(result.message || "Message rejected");
      }

      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} onReset={reset} onChange={() => {
      if (status === "sent" || status === "error") setStatus("idle");
    }}>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden aria-hidden="true" />
      <label>Name<input name="name" autoComplete="name" required maxLength={80} /></label>
      <label>Email<input name="email" autoComplete="email" type="email" required maxLength={120} /></label>
      <div className="message-field">
        <div className="message-heading">
          <label htmlFor="contact-message">Message</label>
          <MessageReply cue={reply}/>
        </div>
        <textarea id="contact-message" name="message" rows={4} required maxLength={4000} {...messageProps}/>
      </div>
      <div className="message-actions">
        <button type="submit" className="button solid" disabled={status === "sending" || status === "sent"}>
          {status === "sending" ? "Sending" : status === "sent" ? "Message sent" : "Send message"}
          {status === "sending" ? <LoaderCircle className="animate-spin" /> : status === "sent" ? <Check /> : <ArrowUpRight />}
        </button>
        {undo && <button className="restore-please" type="button" disabled={status === "sending"} onClick={undo}
          aria-label="Undo removal of please">
          <Undo2 size={18} aria-hidden="true"/> Undo <s>please</s>
        </button>}
      </div>
      <p role="status">
        {status === "sent" && "Thanks! I’ll get back to you by email."}
        {status === "error" && "That didn’t go through. Try again or email me directly."}
      </p>
    </form>
  );
}
