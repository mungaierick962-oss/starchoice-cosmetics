import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  className?: string;
  full?: boolean;
}

export function WhatsAppButton({
  message,
  label = "Enquire on WhatsApp",
  className = "",
  full,
}: WhatsAppButtonProps) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`btn-whatsapp ${full ? "w-full" : ""} ${className}`}
    >
      <MessageCircle className="h-4 w-4" />
      {label}
    </a>
  );
}
