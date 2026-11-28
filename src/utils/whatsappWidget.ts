export const DEFAULT_WHATSAPP_NUMBER = '919845000999';
export const DEFAULT_WELCOME_MESSAGE = 'Hi there! 👋 How can we help you today?';

export function buildWhatsAppChatUrl(
  phoneDigits: string = DEFAULT_WHATSAPP_NUMBER,
  prefillMessage: string = 'Hi Bharathweb! I would like to get a website built at ₹999.'
): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '') || DEFAULT_WHATSAPP_NUMBER;
  const encodedText = encodeURIComponent(prefillMessage.trim());
  return `https://wa.me/${cleanDigits}?text=${encodedText}`;
}
