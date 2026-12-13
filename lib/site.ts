export function buildWhatsAppUrl(ownerWhatsapp: string, message: string) {
  return `https://wa.me/${ownerWhatsapp}?text=${encodeURIComponent(message)}`;
}
