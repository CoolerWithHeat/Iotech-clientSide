"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

type Props = {
    onBack?: () => void;
    slug?: string;
};

function RailSection({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <section className="mt-12 group">
            <h2 className="text-[15px] font-bold text-[#4a2a1d] tracking-wide mb-6">
                {title}
            </h2>

            <div className="flex gap-6">
                <div className="w-[2px] bg-[#E5E0DD] relative shrink-0 rounded-full overflow-hidden">
                    {/* Optional: Active indicator if needed, for now just the static rail */}
                    <div className="h-full w-full bg-[#E5E0DD]" />
                </div>

                {/* Content Area */}
                <div className="flex-1 pb-4">
                    <div className="flex items-start gap-4">
                        {/* Square Bullet (Visual Anchor) */}
                        <span className="mt-[9px] h-[6px] w-[6px] rounded-[1px] bg-[#4a2a1d] shrink-0 opacity-80" />

                        {/* Actual Content */}
                        <div className="min-w-0 flex-1">{children}</div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function LegalConsultationServices({ onBack, slug }: Props) {
    const router = useRouter();
    const [service, setService] = useState<any>(null);
    const [showDesignPattern, setShowDesignPattern] = useState(false);
    const t = useTranslations("services");

    useEffect(() => {
        if (slug) {
            const fetchService = async () => {
                try {
                    const apiUrl =
                        process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
                    const response = await fetch(
                        `${apiUrl}/api/services?filters[slug][$eq]=${slug}`,
                    );
                    const data = await response.json();
                    console.log("Backend response for service:", data);
                    if (data.data && data.data.length > 0) {
                        setService(data.data[0]);
                    }
                } catch (error) {
                    console.error("Error fetching service:", error);
                }
            };

            fetchService();
        }
    }, [slug]);

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            router.back();
        }
    };

    const title = service ? service.title : t('legalConsultation');
    const description = service
        ? service.description
        : "Law Firm is one of the leading...";

    return (
        <div
            className="min-h-screen w-full font-sans flex items-center justify-center"
            style={{
                backgroundColor: "#FDFCFB",
                backgroundImage: `
          repeating-linear-gradient(155deg, rgba(74,42,29,0.03) 0px, rgba(74,42,29,0.03) 1px, transparent 1px, transparent 12px),
          radial-gradient(circle at 38% 30%, rgba(74,42,29,0.04) 0px, transparent 60px)
        `,
            }}
        >
            <div className="mx-auto w-full max-w-[1080px] px-8 md:px-12 py-16 md:py-24">
                <button
                    type="button"
                    onClick={handleBack}
                    className="group inline-flex items-center gap-2 text-[13px] font-medium text-[#8C7B75] hover:text-[#4a2a1d] transition-colors mb-10"
                >
                    <span className="text-lg leading-none transition-transform group-hover:-translate-x-1">
                        <svg
                            width="10"
                            height="17"
                            viewBox="0 0 10 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M0.168066 8.73953C0.0564511 8.62793 0.000638442 8.49959 0.000627897 8.3545C0.000617352 8.20941 0.0564114 8.08106 0.16801 7.96944L7.96878 0.167535C8.08038 0.0559194 8.20873 0.000106525 8.35382 9.59798e-05C8.4989 8.54345e-05 8.62726 0.0558797 8.73887 0.167479L9.57599 1.00447C9.6876 1.11607 9.74341 1.24441 9.74343 1.3895C9.74344 1.53459 9.68764 1.66295 9.57604 1.77456L2.99728 8.35428L9.577 14.933C9.68861 15.0446 9.74443 15.173 9.74444 15.3181C9.74445 15.4632 9.68865 15.5915 9.57705 15.7031L8.74006 16.5402C8.62846 16.6519 8.50012 16.7077 8.35503 16.7077C8.20994 16.7077 8.08159 16.6519 7.96997 16.5403L0.168066 8.73953Z"
                                fill="#4B2615"
                            />
                        </svg>
                    </span>
                    <span className="opacity-70 font-bold">{t('back')}</span>
                </button>
                <div className="h-[35px]"></div>
                <h1 className="text-[42px] md:text-[52px] leading-[1.1] weight-500 tracking-tight text-[#4a2a1d] mb-8">
                    {title}
                </h1>
                <div className="h-[35px]"></div>
                <div className="max-w-[880px] mb-16">
                    <p className="text-[14px] md:text-[15px] leading-[1.9] text-[#6b5a52] font-medium whitespace-pre-wrap">
                        {description}
                    </p>
                </div>

                {(!service || showDesignPattern) && (
                    <>
                        <div className="h-[35px]"></div>
                        <div className="space-y-2">
                            <RailSection title={t('generalConsultations')}>
                                <p className="text-[14px] leading-[1.8] text-[#6b5a52]">
                                    <strong className="text-[#4a2a1d] font-semibold">
                                        At Law Firm
                                    </strong>
                                    , we provide comprehensive legal consultations covering all
                                    legal aspects that our clients may encounter in their daily
                                    lives or business activities. Our goal is to offer accurate
                                    legal advice based on a deep understanding of local and
                                    international laws.
                                </p>
                            </RailSection>
                            <div className="h-[35px]"></div>
                            <RailSection title={t('corporateConsultations')}>
                                <div className="text-[14px] leading-[1.8] text-[#6b5a52] space-y-4">
                                    <p>
                                        We at the Law Firm understand the importance of legal
                                        consultations for companies in building and enhancing their
                                        businesses.
                                    </p>
                                    <p className="font-medium text-[#4a2a1d]">
                                        Our advisory services about:
                                    </p>
                                    <ul className="space-y-2 pl-1">
                                        {[
                                            "Establishing and registering companies.",
                                            "All kinds of contracts and agreements.",
                                            "Commercial disputes.",
                                            "Compliance with local and international laws and regulations.",
                                        ].map((item) => (
                                            <li key={item} className="flex items-start gap-3">
                                                <span className="text-[#BCAAA4] shrink-0 mt-2 text-[10px]">
                                                    –
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </RailSection>
                            <div className="h-[35px]"></div>
                            <RailSection title={t('individualConsultations')}>
                                <div className="text-[14px] leading-[1.8] text-[#6b5a52] space-y-4">
                                    <p>
                                        <strong className="text-[#4a2a1d] font-semibold">
                                            Law Firm
                                        </strong>{" "}
                                        offers customized advisory services for individuals,
                                        including:
                                    </p>
                                    <ul className="space-y-2 pl-1">
                                        {[
                                            "Family issues such as divorce, alimony, and custody.",
                                            "Real estate matters like buying, selling, and renting properties.",
                                            "Employment issues such as hiring and wrongful termination.",
                                            "Criminal cases and defending personal rights.",
                                        ].map((item) => (
                                            <li key={item} className="flex items-start gap-3">
                                                <span className="text-[#BCAAA4] shrink-0 mt-2 text-[10px]">
                                                    –
                                                </span>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </RailSection>
                        </div>
                    </>
                )}

                <div className="h-[35px]"></div>

                {service && (
                    <div className="mt-8">
                        <button
                            onClick={() => setShowDesignPattern(!showDesignPattern)}
                            className="text-[12px] font-medium text-[#8C7B75] hover:text-[#4a2a1d] underline decoration-dotted underline-offset-4 transition-colors opacity-70 hover:opacity-100"
                        >
                            {showDesignPattern
                                ? t('hideDesignPattern')
                                : t('viewDesignPattern')}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
