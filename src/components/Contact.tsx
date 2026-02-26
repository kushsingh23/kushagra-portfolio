import { useEffect, useRef, useState } from "react";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "sending") return;

    // If it was "sent" and user submits again, allow it.
    if (resetTimerRef.current) window.clearTimeout(resetTimerRef.current);

    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/mvzblwkk", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }, // Formspree AJAX pattern
      });

      if (res.ok) {
        form.reset();
        setStatus("sent");

        // Auto-reset button back to normal after 4s
        resetTimerRef.current = window.setTimeout(() => {
          setStatus("idle");
        }, 4000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const buttonText =
    status === "sending" ? "Sending..." : status === "sent" ? "Sent ✓" : "Send Message";

  return (
    <section
      id="contact"
      className="scroll-snap-section min-h-screen w-full flex items-center justify-center relative px-6 md:px-12 lg:px-24 py-24"
    >
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        {/* About Block */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-8 leading-tight">
            Let's create something extraordinary.
          </h2>
          <p className="text-gray-400 font-light leading-relaxed mb-12 text-base md:text-lg">
            Whether you need a scroll-stopping UGC campaign, a cinematic brand film, or a consistent AI
            influencer presence, I bring high-end aesthetics and viral engineering to every project.
          </p>
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-gold-400 font-medium">
              Direct Inquiries
            </p>
            <a
              href="mailto:kushjiya23@gmail.com"
              className="text-xl md:text-2xl font-serif text-white hover:text-gold-400 transition-colors inline-block"
            >
              kushjiya23@gmail.com
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-charcoal-800/40 p-8 md:p-10 rounded-2xl border border-white/5 backdrop-blur-sm">
          <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
            {/* Honeypot (hidden) — if a bot fills this, Formspree treats it as spam */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
            />

            <div className="flex flex-col gap-2 relative group">
              <label
                htmlFor="name"
                className="text-[10px] uppercase tracking-[0.2em] text-gray-500 group-focus-within:text-gold-400 transition-colors"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="bg-transparent border-b border-white/10 py-2 text-white font-light focus:outline-none focus:border-gold-400 transition-colors w-full"
                placeholder="John Doe"
              />
            </div>

            <div className="flex flex-col gap-2 relative group">
              <label
                htmlFor="email"
                className="text-[10px] uppercase tracking-[0.2em] text-gray-500 group-focus-within:text-gold-400 transition-colors"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="bg-transparent border-b border-white/10 py-2 text-white font-light focus:outline-none focus:border-gold-400 transition-colors w-full"
                placeholder="john@example.com"
              />
            </div>

            <div className="flex flex-col gap-2 relative group">
              <label
                htmlFor="message"
                className="text-[10px] uppercase tracking-[0.2em] text-gray-500 group-focus-within:text-gold-400 transition-colors"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="bg-transparent border-b border-white/10 py-2 text-white font-light focus:outline-none focus:border-gold-400 transition-colors resize-none w-full"
                placeholder="Tell me about your project..."
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-4 bg-white text-charcoal-900 font-medium py-4 px-8 rounded-full hover:bg-gold-400 transition-colors self-start tracking-wide text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {buttonText}
            </button>

            {status === "error" && (
              <p className="text-sm text-red-400">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
