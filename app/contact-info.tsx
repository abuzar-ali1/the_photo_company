const number = process.env.NEXT_PUBLIC_STUDIO_WHATSAPP?.replace(/\D/g, "") || "923074604906";
export const phoneLabel = number === "923074604906" ? "+92 307 460 4906" : "+" + number;
export const whatsappURL = (text = "Hi Abdul, I’d like to discuss a shoot with The Photo Company.") =>
  "https://wa.me/" + number + "?text=" + encodeURIComponent(text);

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" d="M16 2.2a13.5 13.5 0 0 0-11.68 20.3L2.35 29.8l7.5-1.96A13.5 13.5 0 1 0 16 2.2Zm0 2.35a11.15 11.15 0 1 1-5.4 20.9l-.61-.34-4.31 1.13 1.15-4.18-.39-.65A11.15 11.15 0 0 1 16 4.55Z"/>
      <path d="M11.65 9.54c.38 0 .52.13.7.56l1.27 3.02c.14.38.06.6-.16.89l-.97 1.17c-.19.22-.24.44-.04.76 1.15 1.98 2.65 3.17 4.56 4 .34.16.55.12.76-.13l1.41-1.76c.21-.27.44-.32.79-.19l3.07 1.48c.39.19.53.31.52.6-.03 1.72-1.02 2.81-2.51 3.17-1.03.24-2.38.05-4.27-.76a16.45 16.45 0 0 1-7.69-6.8c-1.12-2.09-.81-4.21.57-5.51.38-.36.69-.5 1.09-.5Z"/>
    </svg>
  );
}

export function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="2.8" y="2.8" width="18.4" height="18.4" rx="5.4" />
      <circle cx="12" cy="12" r="4.3" /><circle cx="17.55" cy="6.55" r="1.24" stroke="none" fill="currentColor" />
    </svg>
  );
}
