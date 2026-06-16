import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Motive Apparel.",
};

/**
 * Contact page wrapper with metadata.
 * @returns Contact page component
 */
export default function ContactPage() {
  return <ContactPageClient />;
}
