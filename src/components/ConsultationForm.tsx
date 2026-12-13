"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MAISONS } from "@/data/solenne";

export function ConsultationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [maison, setMaison] = useState<string>(MAISONS[0].city);
  const [concern, setConcern] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="flex min-h-[340px] flex-col items-center justify-center rounded-[12px] border border-[#e8e6e1] bg-[#f7f6f3] p-8 text-center">
        <CheckCircle2 className="h-9 w-9 text-[#1a1a1a]" strokeWidth={1.4} />
        <h3 className="font-serif-display mt-4 text-[26px] text-[#1a1a1a]">
          Consultation requested.
        </h3>
        <p className="mt-2 max-w-[340px] text-[14px] leading-relaxed text-[#7a7670]">
          Thank you, {name || "guest"}. Our {maison} Maison specialist will
          confirm your complimentary skin consultation shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-pill-outline mt-6"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-[12px] border border-[#e8e6e1] bg-[#f7f6f3] p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="sol-name" className="block text-[12px] font-medium text-[#1a1a1a]">
            Name
          </label>
          <input
            id="sol-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-[8px] border border-[#e8e6e1] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="sol-email" className="block text-[12px] font-medium text-[#1a1a1a]">
            Email
          </label>
          <input
            id="sol-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-[8px] border border-[#e8e6e1] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="sol-maison" className="block text-[12px] font-medium text-[#1a1a1a]">
          Preferred Maison
        </label>
        <select
          id="sol-maison"
          value={maison}
          onChange={(e) => setMaison(e.target.value)}
          className="mt-1.5 w-full rounded-[8px] border border-[#e8e6e1] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
        >
          {MAISONS.map((m) => (
            <option key={m.city} value={m.city}>
              {m.city} — {m.address}
            </option>
          ))}
          <option value="Virtual">Virtual 1-to-1 Video Consultation</option>
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="sol-concern" className="block text-[12px] font-medium text-[#1a1a1a]">
          Skin notes
        </label>
        <textarea
          id="sol-concern"
          rows={4}
          value={concern}
          onChange={(e) => setConcern(e.target.value)}
          placeholder="Tell us about your current routine or sensitivities"
          className="mt-1.5 w-full resize-none rounded-[8px] border border-[#e8e6e1] bg-white px-3.5 py-2.5 text-[14px] text-[#1a1a1a] focus:border-[#1a1a1a] focus:outline-none"
        />
      </div>

      <button type="submit" className="btn-pill-dark mt-5 w-full">
        <span>Book complimentary consultation</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
