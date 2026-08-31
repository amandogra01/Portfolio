"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, CheckCircle } from "lucide-react";
import { siteConfig, socialLinks } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import AmbientBackground from "@/components/ui/AmbientBackground";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

const socialIconMap = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  email: Mail,
};

const contactOrbs = [
  {
    className:
      "bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 translate-y-1/2 bg-accent/5",
    delay: 0,
  },
];

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission — replace with your backend/API
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      className="section-padding relative"
      aria-label="Contact"
    >
      <AmbientBackground orbs={contactOrbs} />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          label="Contact"
          title="Get in touch"
          description="Open to frontend developer and UI/UX design roles. Send me a message."
          align="center"
          className="mx-auto text-center"
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-12 lg:grid-cols-5">
          {/* Contact Info */}
          <div className="space-y-8 lg:col-span-2">
            <div>
              <h3 className="font-heading text-lg font-semibold text-text">
                Get in Touch
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Open to frontend developer roles, UI/UX positions, and remote
                opportunities.
              </p>
            </div>

            <a
              href={`mailto:${siteConfig.email}`}
              className="glass group flex items-center gap-4 rounded-xl p-4 transition-all duration-300 hover:border-accent/30"
              data-cursor="hover"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Mail size={18} className="text-accent" />
              </div>
              <div>
                <p className="text-xs text-text-secondary">Email</p>
                <p className="font-medium text-text transition-colors group-hover:text-accent">
                  {siteConfig.email}
                </p>
              </div>
            </a>

            {/* Social Links */}
            <div>
              <p className="mb-4 text-sm font-medium text-text-secondary">
                Connect with me
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => {
                  const Icon =
                    socialIconMap[link.icon as keyof typeof socialIconMap];
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass group flex h-12 w-12 items-center justify-center rounded-xl text-text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                      aria-label={link.name}
                      title={link.name}
                      data-cursor="hover"
                    >
                      <Icon
                        size={20}
                        className="transition-transform duration-300 group-hover:scale-110"
                      />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass flex flex-col items-center justify-center rounded-2xl p-12 text-center"
              >
                <CheckCircle size={48} className="mb-4 text-accent" />
                <h3 className="font-heading text-xl font-semibold text-text">
                  Message Sent!
                </h3>
                <p className="mt-2 text-sm text-text-secondary">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 text-sm text-accent hover:underline"
                  data-cursor="hover"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass space-y-5 rounded-2xl p-6 md:p-8"
              >
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-text-secondary"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-text transition-colors placeholder:text-text-secondary/50 focus:border-accent/50 focus:outline-none"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-text-secondary"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-base text-text transition-colors placeholder:text-text-secondary/50 focus:border-accent/50 focus:outline-none"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-text-secondary"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-sm text-text transition-colors placeholder:text-text-secondary/50 focus:border-accent/50 focus:outline-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <MagneticButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
