export const SITE_CONFIG = {
  whatsappPhone: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || '573000000000',
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/astaviklab',
  youtubeUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL || 'https://youtube.com/@astaviklab',
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappPhone}?text=${encodeURIComponent(message)}`;
}
