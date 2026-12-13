import { ContactForm } from "@/components/ContactForm"

export const metadata = { title: "Contact" }

export default function ContactPage() {
  return (
    <section className="contact">
      <h1>Get in touch</h1>
      <ContactForm />
    </section>
  )
}
