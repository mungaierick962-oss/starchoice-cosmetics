import { MessageCircle } from "lucide-react";
import { whatsappUrl, generalEnquiryMessage } from "@/lib/whatsapp";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl(generalEnquiryMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-charcoal-900 shadow-soft transition hover:scale-105 hover:bg-[#1ebe5a] animate-fade-in"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
