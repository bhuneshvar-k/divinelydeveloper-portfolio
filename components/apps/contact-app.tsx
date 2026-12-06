"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/lib/data";

/** Opens the visitor's own mail client; nothing is sent to a server. */
export function ContactApp() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const query = new URLSearchParams({ subject, body }).toString().replace(/\+/g, "%20");
    window.location.href = `mailto:${profile.email}?${query}`;
  }

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col p-5 text-sm">
      <dl className="space-y-2 border-b border-line pb-3">
        <div className="flex gap-3">
          <dt className="w-14 text-muted">To</dt>
          <dd>{profile.email}</dd>
        </div>
        <div className="flex items-center gap-3">
          <dt className="w-14 text-muted">
            <label htmlFor="mail-subject">Subject</label>
          </dt>
          <dd className="flex-1">
            <input
              id="mail-subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              className="w-full bg-transparent outline-none placeholder:text-muted"
              placeholder="What are you building?"
            />
          </dd>
        </div>
      </dl>
      <label htmlFor="mail-body" className="sr-only">
        Message
      </label>
      <textarea
        id="mail-body"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        className="mt-3 min-h-32 flex-1 resize-none bg-transparent leading-relaxed outline-none placeholder:text-muted"
        placeholder="Write your message. Sending opens your own mail app."
      />
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3">
        <ul className="flex gap-4 text-muted">
          {profile.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-text">
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
        <button type="submit" className="rounded-full bg-accent px-4 py-2 font-medium text-bg transition-opacity hover:opacity-90">
          Send
        </button>
      </div>
    </form>
  );
}
