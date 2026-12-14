import React, { useState } from "react";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  ChevronDown,
  MessageCircle,
} from "lucide-react";

import { Navbar } from "./NavBar";

const EMAIL = "support@campusbite.com";

const contacts = [
  { icon: MapPin, title: "Visit us", text: "College Campus, India" },
  { icon: Mail, title: "Email us", text: EMAIL, href: `mailto:${EMAIL}` },
  {
    icon: Phone,
    title: "Call us",
    text: "+91 98765 43210",
    href: "tel:+919876543210",
  },
  { icon: Clock, title: "Open hours", text: "Mon - Sat: 9 AM - 8 PM" },
];

const faqs = [
  {
    q: "How do I place an order?",
    a: "Open the menu, add items to your cart and confirm your order.",
  },
  {
    q: "Where do I collect my food?",
    a: "Collect it from the canteen counter.",
  },
  {
    q: "Is the canteen open on Sunday?",
    a: "No, we are open Monday to Saturday, 9 AM to 8 PM.",
  },
];

const inputClass =
  "w-full rounded-2xl border border-orange-100 bg-[#fffaf7] px-4 py-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100 transition";

export const ContactUs = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [open, setOpen] = useState(0);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Abhi email app khulta hai. Backend API ho to yahan call karo.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.email}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="ct-body w-full overflow-x-clip bg-[#fffaf7] text-[#3b2416]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        .ct-body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; }
        .ct-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }

        .ct-up { animation: ctUp .7s ease both; }
        @keyframes ctUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

        @media (prefers-reduced-motion: reduce) { .ct-up { animation: none; } }
      `}</style>

      <Navbar />

      {/* ===== HERO ===== */}
      <section className="bg-gradient-to-br from-[#fff0e2] via-[#fffaf5] to-[#ffe6ee] px-4 pt-14 pb-28 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white shadow-sm px-4 py-1.5 text-sm font-semibold text-orange-700">
          <MessageCircle size={15} />
          We are here to help
        </span>
        <h1 className="ct-display mt-5 text-5xl sm:text-6xl font-extrabold tracking-tight">
          Let's{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-rose-500">
            talk food.
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-[#7a5a45]">
          Question, feedback or a food idea? Send us a message.
        </p>
      </section>

      {/* ===== CONTACT CARDS ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {contacts.map(({ icon: Icon, title, text, href }, i) => {
          const Card = href ? "a" : "div";
          return (
            <Card
              key={title}
              href={href}
              style={{ animationDelay: `${i * 100}ms` }}
              className="ct-up group block rounded-3xl bg-white border border-orange-100 p-6 text-center shadow-lg shadow-orange-100/60 hover:border-orange-300 transition-colors"
            >
              <span className="mx-auto grid place-items-center w-14 h-14 rounded-2xl bg-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <Icon size={24} />
              </span>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-1 text-sm text-[#8a6a52] break-words">{text}</p>
            </Card>
          );
        })}
      </section>

      {/* ===== FORM + FAQ ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 grid lg:grid-cols-2 gap-10 items-start">
        <form
          onSubmit={handleSubmit}
          className="rounded-[32px] bg-white border border-orange-100 p-6 sm:p-8 shadow-sm space-y-4"
        >
          <h2 className="ct-display text-3xl font-extrabold">
            Send a <span className="text-orange-500">message</span>
          </h2>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">
              Your name
            </span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Enter your name"
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className={inputClass}
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Write your message..."
              className={`${inputClass} resize-none`}
            />
          </label>

          <button
            type="submit"
            className="w-full inline-flex justify-center items-center gap-2 cursor-pointer rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white py-3.5 font-bold shadow-lg shadow-orange-300/60 hover:-translate-y-0.5 transition"
          >
            Send message <Send size={18} />
          </button>
        </form>

        <div>
          <h2 className="ct-display text-3xl font-extrabold">
            Quick <span className="text-orange-500">answers</span>
          </h2>

          <div className="mt-6 space-y-3">
            {faqs.map(({ q, a }, i) => (
              <div
                key={q}
                className="rounded-2xl bg-white border border-orange-100 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? -1 : i)}
                  aria-expanded={open === i}
                  className="w-full flex justify-between items-center gap-3 p-5 text-left font-bold cursor-pointer"
                >
                  {q}
                  <ChevronDown
                    className={`shrink-0 text-orange-500 transition-transform ${open === i ? "rotate-180" : ""}`}
                  />
                </button>
                {open === i && (
                  <p className="ct-up px-5 pb-5 text-sm text-[#8a6a52]">{a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};