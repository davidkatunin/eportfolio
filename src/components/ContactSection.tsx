"use client";

import { LuMail, LuGithub, LuLinkedin, LuSend, LuInstagram } from "react-icons/lu";
import { useState, useEffect } from "react";
import { AlertPopup } from "@/components/AlertPopup";

export function ContactSection() {
  const [alert, setAlert] = useState<{
    open: boolean;
    variant: "success" | "error";
    title: string;
    description: string;
  }>({
    open: false,
    variant: "success",
    title: "",
    description: "",
  });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const showAlert = (
    variant: "success" | "error",
    title: string,
    description: string
  ) => {
    setAlert({ open: true, variant, title, description });

    window.setTimeout(() => {
      setAlert((prev) => ({ ...prev, open: false }));
    }, 2500);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const fd = new FormData(form);

    const payload = {
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      message: String(fd.get("message") || ""),
    };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      console.error(await res.json());
      showAlert("error", "Something went wrong", "Please try again in a moment.");
      return;
    }

    showAlert("success", "Message sent!", "Thanks for reaching out — I’ll get back to you soon.");
    form.reset();
  };

  return (
    <section className="py-20 relative bg-[#050816]">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center gap-3 mb-4">
          <LuSend className="w-6 h-6 text-[#00f5ff]" />
          <span className="text-[#00f5ff] tracking-wider uppercase text-sm">
            Get In Touch
          </span>
        </div>
        <h2 className="mb-8 text-white">Let&apos;s Build Something</h2>
        <p className="text-gray-300 mb-12 text-xl max-w-2xl">
          Have a question, new opportunity, or just want to have a quick chat?
          Feel free to send me a message.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <div className="p-6 bg-[#0a0e27] border border-gray-800 transition-colors hover:border-[#00f5ff]/50">
              <LuMail className="w-8 h-8 text-[#00f5ff] mb-4" />
              <h4 className="text-white mb-2">Email</h4>
              <a
                href="mailto:davidkatunin@gmail.com"
                className="text-gray-300 hover:text-[#00f5ff] transition-colors"
              >
                davidkatunin@gmail.com
              </a>
            </div>

            <div className="p-6 bg-[#0a0e27] border border-gray-800 transition-colors hover:border-[#00f5ff]/50">
              <h4 className="text-white mb-4">Social</h4>
              <div className="flex gap-4">
                <a
                  target="_"
                  href="https://github.com/davidkatunin"
                  className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:border-[#00f5ff] hover:text-[#00f5ff] transition-transform duration-200 hover:scale-105 hover:-translate-y-0.5"
                >
                  <LuGithub className="w-5 h-5" />
                </a>
                <a
                  target="_"
                  href="https://www.linkedin.com/in/david-katunin-783108197/"
                  className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:border-[#00f5ff] hover:text-[#00f5ff] transition-transform duration-200 hover:scale-105 hover:-translate-y-0.5"
                >
                  <LuLinkedin className="w-5 h-5" />
                </a>
                <a
                  target="_"
                  href="https://www.instagram.com/dova.visuals/"
                  className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:border-[#00f5ff] hover:text-[#00f5ff] transition-transform duration-200 hover:scale-105 hover:-translate-y-0.5"
                >
                  <LuInstagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="p-6 bg-[#0a0e27] border border-gray-800">
            {mounted ? (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="name" className="block text-sm text-gray-300 mb-2">
                    Name
                  </label>
                  <input
                    name="name"
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 bg-[#050816] border border-gray-700 text-white focus:border-[#00f5ff] focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 bg-[#050816] border border-gray-700 text-white focus:border-[#00f5ff] focus:outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    rows={4}
                    className="w-full px-4 py-2 bg-[#050816] border border-gray-700 text-white focus:border-[#00f5ff] focus:outline-none transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-[#00f5ff] text-[#0a0e27] hover:bg-[#00f5ff]/90 transition-transform duration-200 cyber-glow-cyan hover:scale-105 hover:-translate-y-0.5 active:scale-95"
                >
                  Send Message
                </button>
              </form>
            ) : (
              <div aria-hidden className="w-full h-52 bg-[#050816] animate-pulse" />
            )}
          </div>
        </div>
      </div>

      <div className="text-center pt-8 border-t border-gray-800">
        <p className="text-gray-400">© 2027 David Katunin</p>
      </div>

      <AlertPopup
        open={alert.open}
        variant={alert.variant}
        title={alert.title}
        description={alert.description}
      />
    </section>
  );
}
