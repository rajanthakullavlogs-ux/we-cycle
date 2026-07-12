"use client";

import { useState } from "react";
import { submitContactForm } from "../actions";

export default function ContactForm() {
  const [isPending, setIsPending] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const result = await submitContactForm(formData);

    if (result.error) {
      setMessage({ type: "error", text: result.error });
    } else {
      setMessage({ type: "success", text: "Message sent successfully! We will get back to you soon." });
      (e.target as HTMLFormElement).reset();
    }
    
    setIsPending(false);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      {message && (
        <div className={`p-4 rounded-md ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}
      <div>
        <label className="block font-label-btn text-label-btn text-on-surface mb-2" htmlFor="name">Name</label>
        <input className="w-full bg-surface-container border-outline border rounded px-4 py-3 font-body-md text-on-surface focus:ring-0 focus:border-[#0098DA] focus:border-2 transition-all" id="name" name="name" placeholder="Jane Doe" required type="text" />
      </div>
      <div>
        <label className="block font-label-btn text-label-btn text-on-surface mb-2" htmlFor="email">Email</label>
        <input className="w-full bg-surface-container border-outline border rounded px-4 py-3 font-body-md text-on-surface focus:ring-0 focus:border-[#0098DA] focus:border-2 transition-all" id="email" name="email" placeholder="jane@example.com" required type="email" />
      </div>
      <div>
        <label className="block font-label-btn text-label-btn text-on-surface mb-2" htmlFor="subject">Subject</label>
        <select className="w-full bg-surface-container border-outline border rounded px-4 py-3 font-body-md text-on-surface focus:ring-0 focus:border-[#0098DA] focus:border-2 transition-all" id="subject" name="subject">
          <option>General Inquiry</option>
          <option>Donating a Bike</option>
          <option>Volunteering</option>
          <option>Partnership</option>
        </select>
      </div>
      <div>
        <label className="block font-label-btn text-label-btn text-on-surface mb-2" htmlFor="message">Message</label>
        <textarea className="w-full bg-surface-container border-outline border rounded px-4 py-3 font-body-md text-on-surface focus:ring-0 focus:border-[#0098DA] focus:border-2 transition-all resize-y" id="message" name="message" placeholder="How can we help?" required rows={5}></textarea>
      </div>
      <button 
        disabled={isPending}
        className="w-full font-label-btn text-label-btn bg-[#0098DA] text-white px-8 py-4 rounded-full border-b-4 border-[#006C9C] hover:translate-y-[2px] hover:border-b-2 active:translate-y-[4px] active:border-b-0 transition-all flex justify-center items-center gap-2 mt-4 disabled:opacity-70" 
        type="submit"
      >
        <span>{isPending ? "Sending..." : "Send Message"}</span>
        <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>send</span>
      </button>
    </form>
  );
}
