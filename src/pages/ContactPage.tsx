import { useState } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/config/site";
import { generalEnquiryMessage } from "@/lib/whatsapp";
import { useSeo } from "@/lib/seo";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}
type Status = "idle" | "success" | "error";

export function ContactPage() {
  useSeo({
    title: "Contact",
    description:
      "Contact Starchoice Cosmetics by phone, WhatsApp or email. Published hours: Monday–Friday, 9am–6pm East Africa Time.",
  });

  const [form, setForm] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  function validate(): boolean {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address.";
    if (!form.subject.trim()) e.subject = "Please add a subject.";
    if (form.message.trim().length < 10) e.message = "Please add a message of at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    // This prototype has no backend form service. We do not pretend to send.
    if (validate()) {
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    } else {
      setStatus("error");
    }
  }

  const field = (key: keyof FormState, label: string, type = "text") => (
    <div>
      <label className="label" htmlFor={key}>{label}</label>
      {type === "textarea" ? (
        <textarea
          id={key}
          rows={5}
          value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          className="input"
          aria-invalid={!!errors[key]}
        />
      ) : (
        <input
          id={key}
          type={type}
          value={form[key]}
          onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
          className="input"
          aria-invalid={!!errors[key]}
        />
      )}
      {errors[key] && <p className="mt-1 text-xs text-blush-500">{errors[key]}</p>}
    </div>
  );

  return (
    <div className="container-px mx-auto max-w-7xl py-12">
      <p className="eyebrow mb-2">We're here to help</p>
      <h1 className="font-serif text-4xl text-charcoal-900 sm:text-5xl">Contact us</h1>
      <p className="mt-3 max-w-xl text-sm text-charcoal-500">
        Reach us using the details below or send a message through the form. Our published hours are
        Monday to Friday, 9:00 am to 6:00 pm East Africa Time.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        {/* Details */}
        <div className="space-y-4">
          <a href={`tel:${siteConfig.contact.phone}`} className="flex items-start gap-3 border border-charcoal-100 bg-white p-5 shadow-card transition hover:border-charcoal-400">
            <Phone className="mt-0.5 h-5 w-5 text-sage-500" />
            <div>
              <h2 className="text-sm font-medium text-charcoal-800">Phone</h2>
              <p className="text-sm text-charcoal-600">{siteConfig.contact.phoneDisplay}</p>
              <p className="mt-1 text-xs text-charcoal-400">Tap to call</p>
            </div>
          </a>

          <div className="flex items-start gap-3 border border-charcoal-100 bg-white p-5 shadow-card">
            <MessageCircle className="mt-0.5 h-5 w-5 text-sage-500" />
            <div className="flex-1">
              <h2 className="text-sm font-medium text-charcoal-800">WhatsApp</h2>
              <p className="text-sm text-charcoal-600">{siteConfig.contact.phoneDisplay}</p>
              <div className="mt-3">
                <WhatsAppButton message={generalEnquiryMessage()} label="Chat now" />
              </div>
            </div>
          </div>

          <a href={`mailto:${siteConfig.contact.email}`} className="flex items-start gap-3 border border-charcoal-100 bg-white p-5 shadow-card transition hover:border-charcoal-400">
            <Mail className="mt-0.5 h-5 w-5 text-sage-500" />
            <div>
              <h2 className="text-sm font-medium text-charcoal-800">Email</h2>
              <p className="text-sm text-charcoal-600">{siteConfig.contact.email}</p>
            </div>
          </a>

          <div className="flex items-start gap-3 border border-charcoal-100 bg-white p-5 shadow-card">
            <MapPin className="mt-0.5 h-5 w-5 text-sage-500" />
            <div>
              <h2 className="text-sm font-medium text-charcoal-800">Address</h2>
              {siteConfig.contact.addressLines.map((l) => (
                <p key={l} className="text-sm text-charcoal-600">{l}</p>
              ))}
              <p className="mt-2 text-xs text-charcoal-400">
                Address shown is published reference information, not independently verified by this prototype.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border border-charcoal-100 bg-white p-5 shadow-card">
            <Clock className="mt-0.5 h-5 w-5 text-sage-500" />
            <div>
              <h2 className="text-sm font-medium text-charcoal-800">Hours</h2>
              <p className="text-sm text-charcoal-600">{siteConfig.contact.hours}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="border border-charcoal-100 bg-white p-6 shadow-card sm:p-8">
          <h2 className="font-serif text-2xl text-charcoal-900">Send a message</h2>
          <p className="mt-1 text-xs text-charcoal-400">
            This form validates your input but is not connected to a messaging service yet. No message
            is sent until a backend is added.
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
            {field("name", "Your name")}
            {field("email", "Email address", "email")}
            {field("subject", "Subject")}
            {field("message", "Message", "textarea")}

            <button type="submit" className="btn-primary w-full">Send message</button>
          </form>

          {status === "success" && (
            <div className="mt-4 flex items-start gap-2 border border-sage-200 bg-sage-50 p-4 text-sm text-sage-600">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Thank you — your message passed validation. A messaging service is not connected yet,
                so it was not actually sent. Please use WhatsApp or email to reach us in the meantime.
              </span>
            </div>
          )}
          {status === "error" && (
            <div className="mt-4 flex items-start gap-2 border border-blush-200 bg-blush-50 p-4 text-sm text-blush-600">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>Please correct the highlighted fields and try again.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
