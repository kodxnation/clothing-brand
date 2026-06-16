"use client";

import { FormEvent, useState } from "react";
import AnimateIn from "@/components/ui/AnimateIn";
import Button from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";

/**
 * Contact page with form and info.
 * @returns Contact page component
 */
export default function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);

  /**
   * Handles contact form submission.
   * @param event - Form submit event
   */
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="container-main section-padding">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div>
          <PageHeader
            label="Get in Touch"
            title="Contact"
            description="Have a question about an order, sizing, or collaboration? We'd love to hear from you. Our team typically responds within 24 hours."
          />

          <div className="space-y-8">
            {[
              { label: "Email", value: "hello@motiveapparel.com" },
              { label: "Location", value: "New York, NY" },
              { label: "Hours", value: "Mon – Fri, 9am – 6pm EST" },
            ].map((item, index) => (
              <AnimateIn key={item.label} delay={200 + index * 80}>
                <ContactInfo label={item.label} value={item.value} />
              </AnimateIn>
            ))}
          </div>
        </div>

        <AnimateIn delay={150} variant="scale">
          <div className="surface-card rounded-3xl p-8 lg:p-10">
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-white/[0.04]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h2 className="text-display mt-8 text-xl font-bold uppercase text-white">
                  Message Sent
                </h2>
                <p className="text-body mt-3">
                  Thanks for reaching out. We&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <FormField label="Name" id="name" type="text" required />
                <FormField label="Email" id="email" type="email" required />
                <div>
                  <label htmlFor="subject" className="text-label mb-3 block">
                    Subject
                  </label>
                  <select
                    id="subject"
                    required
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 focus:border-white/25 focus:bg-white/[0.04]"
                  >
                    <option value="" className="bg-zinc-900">
                      Select a topic
                    </option>
                    <option value="order" className="bg-zinc-900">
                      Order Inquiry
                    </option>
                    <option value="sizing" className="bg-zinc-900">
                      Sizing Help
                    </option>
                    <option value="collab" className="bg-zinc-900">
                      Collaboration
                    </option>
                    <option value="other" className="bg-zinc-900">
                      Other
                    </option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="text-label mb-3 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-zinc-600 focus:border-white/25 focus:bg-white/[0.04]"
                    placeholder="How can we help?"
                  />
                </div>
                <Button type="submit" fullWidth>
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </AnimateIn>
      </div>
    </div>
  );
}

interface ContactInfoProps {
  label: string;
  value: string;
}

/**
 * Renders a contact info row.
 * @param props - Label and value
 * @returns Contact info element
 */
function ContactInfo({ label, value }: ContactInfoProps) {
  return (
    <div className="border-l border-white/[0.08] pl-5">
      <p className="text-label">{label}</p>
      <p className="mt-2 text-[15px] text-white">{value}</p>
    </div>
  );
}

interface FormFieldProps {
  label: string;
  id: string;
  type: string;
  required?: boolean;
}

/**
 * Renders a form input field.
 * @param props - Field configuration
 * @returns Form field element
 */
function FormField({ label, id, type, required }: FormFieldProps) {
  return (
    <div>
      <label htmlFor={id} className="text-label mb-3 block">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 focus:border-white/25 focus:bg-white/[0.04]"
      />
    </div>
  );
}
