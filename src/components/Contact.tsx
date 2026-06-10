"use client";

import { useState } from "react";

const budgetOptions = ["$2k – $5k", "$5k – $15k", "$15k – $30k", "$30k+", "Not sure yet"];

export default function Contact() {
  const [budget, setBudget] = useState("");

  return (
    <section id="contact" className="border-t border-zinc-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="section-label mb-6">06 / Get in Touch</p>
            <h2 className="heading-serif text-[clamp(2.5rem,5vw,4rem)] leading-tight">
              Let&apos;s build <em className="font-serif italic text-lime">something</em> great.
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-light lg:text-base">
              Tell us about your project. We&apos;ll get back to you within 24 hours with an honest
              assessment and a rough quote.
            </p>

            <div className="mt-12 space-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest2 text-lime">Email</p>
                <p className="mt-2 text-white">hello@eunix.co</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest2 text-lime">
                  Response Time
                </p>
                <p className="mt-2 text-white">Within 24 hours</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest2 text-lime">
                  Location
                </p>
                <p className="mt-2 text-white">Remote-first · Global</p>
              </div>
            </div>
          </div>

          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest2 text-muted">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="Jane Smith"
                  required
                  className="w-full border border-zinc-800 bg-surface-input px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest2 text-muted">
                  Email *
                </label>
                <input
                  type="email"
                  placeholder="jane@company.com"
                  required
                  className="w-full border border-zinc-800 bg-surface-input px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest2 text-muted">
                Company
              </label>
              <input
                type="text"
                placeholder="Company or project name"
                className="w-full border border-zinc-800 bg-surface-input px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest2 text-muted">
                Service Needed *
              </label>
              <select
                required
                defaultValue=""
                className="w-full appearance-none border border-zinc-800 bg-surface-input px-4 py-3.5 text-sm text-white focus:border-zinc-600 focus:outline-none"
              >
                <option value="" disabled>
                  Select a service...
                </option>
                <option value="ui-ux">UI/UX Design</option>
                <option value="frontend">Frontend Development</option>
                <option value="design-system">Design Systems</option>
                <option value="mobile">Mobile Design</option>
                <option value="full">Full Project</option>
              </select>
            </div>

            <div>
              <label className="mb-3 block text-[10px] font-bold uppercase tracking-widest2 text-muted">
                Budget Range
              </label>
              <div className="flex flex-wrap gap-2">
                {budgetOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setBudget(option)}
                    className={`border px-4 py-2.5 text-xs transition-colors ${
                      budget === option
                        ? "border-lime bg-lime/10 text-lime"
                        : "border-zinc-800 text-muted-light hover:border-zinc-600"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-bold uppercase tracking-widest2 text-muted">
                Project Details *
              </label>
              <textarea
                required
                rows={5}
                placeholder="Describe your project, timeline, and any specific requirements..."
                className="w-full resize-none border border-zinc-800 bg-surface-input px-4 py-3.5 text-sm text-white placeholder:text-zinc-600 focus:border-zinc-600 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 bg-lime py-4 text-xs font-bold uppercase tracking-wider text-black transition-opacity hover:opacity-90"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
              Send Enquiry
            </button>

            <p className="text-center text-xs text-muted">
              We respect your privacy. No spam, ever.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
