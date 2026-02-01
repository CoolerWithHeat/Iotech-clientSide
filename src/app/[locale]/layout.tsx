import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { DM_Sans } from "next/font/google";
import { ReduxProvider } from "@/store/provider";

const dmSans = DM_Sans({
    subsets: ["latin", "latin-ext"],
    variable: "--font-dm-sans",
    weight: ["400", "500", "600", "700"],
});

export function generateStaticParams() {
    return [{ locale: 'en' }, { locale: 'ar' }];
}

export default async function LocaleLayout({
    children,
    params
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    const { locale } = await params;

    // Ensure that the incoming `locale` is valid
    if (!routing.locales.includes(locale as any)) {
        notFound();
    }

    const messages = await getMessages();
    const direction = locale === 'ar' ? 'rtl' : 'ltr';

    return (
        <html lang={locale} dir={direction}>
            <body className={`${dmSans.variable} antialiased overflow-x-hidden`}>
                <ReduxProvider>
                    <NextIntlClientProvider messages={messages}>
                        {children}
                    </NextIntlClientProvider>
                </ReduxProvider>
            </body>
        </html>
    );
}
