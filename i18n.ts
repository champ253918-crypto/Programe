import { getRequestConfig } from 'next-intl/server';
import { routing } from '@/app/admin/i18n/routing'; // ปรับ path ตามไฟล์ routing ของคุณในโฟลเดอร์ i18n

export default getRequestConfig(async ({ locale }) => {
  let activeLocale = locale;
  if (!activeLocale || !routing.locales.includes(activeLocale as any)) {
    activeLocale = routing.defaultLocale;
  }

  return {
    locale: activeLocale,
    messages: (await import(`./messages/${activeLocale}.json`)).default,
  };
});