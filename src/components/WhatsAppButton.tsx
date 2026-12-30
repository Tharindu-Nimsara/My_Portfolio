import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";

export function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Tharindu on WhatsApp"
      title="Chat on WhatsApp"
      className="no-print fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 grid size-14 place-items-center rounded-full border-2 border-white bg-[#25d366] text-white shadow-[0_6px_20px_rgba(11,26,58,0.28)] transition-colors hover:bg-[#1da851] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
