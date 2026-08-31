"use client";

import { useState } from "react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    // TODO: wire up to your actual subscribe endpoint
    setSubmitted(true);
  }

  return (
    <div className="border-2 border-accent px-5 py-4">
      <h2 className="flex items-center gap-2 pb-2">
        <span className="w-4 h-[3px] bg-accent shrink-0" />
        <span className="font-sans text-base font-bold text-ink">Newsletter</span>
      </h2>
      <p className="font-sans text-sm text-ink/70 mb-3">
        Get top stories delivered to your inbox every morning.
      </p>

      {submitted ? (
        <p className="font-sans text-sm font-semibold text-accent">
          Thanks — you&apos;re subscribed!
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full border hairline px-3 py-2 text-sm font-sans text-ink focus:outline-none focus:border-accent"
          />
          <button
            type="submit"
            className="w-full bg-accent text-white text-sm font-sans font-bold py-2 hover:bg-accent-dark transition-colors"
          >
            Subscribe
          </button>
        </form>
      )}
    </div>
  );
}