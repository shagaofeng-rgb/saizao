import Image from "next/image";
import { company } from "@/lib/site-data";

type WhatsAppLinkProps = {
  floating?: boolean;
  label?: string;
};

export function WhatsAppLink({ floating = false, label = "Chat on WhatsApp" }: WhatsAppLinkProps) {
  return (
    <a
      className={floating ? "whatsapp-link whatsapp-float" : "whatsapp-link"}
      href={company.whatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floating ? label : undefined}
      title={floating ? label : undefined}
    >
      {/* Original app icon published by WhatsApp at https://play.google.com/store/apps/details?id=com.whatsapp */}
      <Image
        className="whatsapp-mark"
        src="/images/whatsapp-official.png"
        alt=""
        width={32}
        height={32}
        loading={floating ? "eager" : "lazy"}
        unoptimized
      />
      {!floating && <span>{label}</span>}
    </a>
  );
}
