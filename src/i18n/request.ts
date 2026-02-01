import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

const locales = ['en', 'ar'];

export default getRequestConfig(async ({ requestLocale }) => {
    const locale = await requestLocale;
    console.log('Loading messages for locale:', locale);

    if (!locale || !locales.includes(locale as any)) {
        console.error('Invalid locale:', locale);
        notFound();
    }

    try {
        const messages = (await import(`../../messages/${locale}.json`)).default;
        console.log('Successfully loaded messages for:', locale);
        return {
            locale,
            messages
        };
    } catch (error) {
        console.error('Failed to load messages for locale:', locale, error);
        notFound();
    }
});


