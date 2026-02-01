"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    quote:
      "With the help of the hospitable staff of Al Safar and Partners I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced. I was always updated about my case and my queries never went unanswered.",
    name: "Mohammed Saif",
    position: "CEO/Company",
    image: "/images/guy.png",
  },
];

export function MiniFooter() {
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState("");
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");

  const handleSubscribe = async () => {
    if (!email) return;

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_STRAPI_API_URL || "http://localhost:1337";
      const response = await fetch(`${apiUrl}/api/subscriptions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: {
            email: email,
          },
        }),
      });

      if (response.ok) {
        setShowModal(true);
        setEmail("");
      } else {
        console.error("Subscription failed:", response.statusText);
      }
    } catch (error) {
      console.error("Error subscribing:", error);
    }
  };

  return (
    <footer className="w-full bg-[#4B2615] pt-16 pb-8 px-6 border-t border-white/10 flex flex-col items-center justify-center min-h-[250px] relative">
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="relative bg-[#202120] p-16 md:p-24 rounded-2xl shadow-2xl border border-white/20 max-w-4xl w-full mx-6 text-center">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-6 right-6 text-white/60 hover:text-white text-3xl font-bold p-4"
            >
              ✕
            </button>
            <h3 className="text-5xl md:text-7xl font-bold text-white mb-8">
              {t("thankYou")}
            </h3>
            <p className="text-white/80 text-2xl md:text-4xl">
              {t("subscribedMessage")}
            </p>
          </div>
        </div>
      )}

      <div className="w-full lg:w-[80%] mx-auto flex flex-col justify-between min-h-[180px]">
        <div className="w-full flex flex-col lg:flex-row items-center gap-y-10">
          <div className="w-full flex justify-center lg:justify-end">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-[20px] lg:gap-[30px] lg:pr-[140px]">
              <div className="relative bg-white w-[225px] h-[40px] rounded-[6px] shadow-inner overflow-hidden">
                <input
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-full w-full bg-transparent !pl-[20px] pr-[110px] text-[#4B2615] outline-none placeholder:text-black text-[14px] font-normal"
                />
                <button
                  onClick={handleSubscribe}
                  className="absolute top-1/2 right-[8px] -translate-y-1/2 h-[30px] w-[100px] bg-[#4B2615] text-white rounded-[8px] text-[12px] font-semibold hover:bg-[#3d1f11] transition-colors"
                >
                  {t("subscribeButton")}
                </button>
              </div>
              <div className="flex items-center gap-[20px] lg:gap-[40px]">
                <span className="text-white text-[14px] lg:text-[16px] font-medium">
                  {t("contacts")}
                </span>
                <div className="flex items-center gap-4">
                  {/* Icons remain unchanged */}
                  <div className="w-6 h-6 flex items-center justify-center">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 13"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M15.8303 1.52682C15.3816 2.18307 14.8392 2.74222 14.2031 3.20428C14.2098 3.29803 14.2131 3.43865 14.2131 3.62615C14.2131 4.49669 14.0859 5.36722 13.8314 6.23776C13.577 7.1016 13.1886 7.93195 12.6662 8.72883C12.1506 9.5257 11.5345 10.2322 10.818 10.8482C10.1015 11.4576 9.23767 11.9465 8.22651 12.3148C7.21535 12.6764 6.13388 12.8572 4.98209 12.8572C3.16736 12.8572 1.50664 12.3717 -5.22919e-05 11.4007C0.234323 11.4275 0.495483 11.4409 0.78343 11.4409C2.29013 11.4409 3.63276 10.9788 4.81133 10.0547C4.10821 10.0413 3.47874 9.82704 2.92294 9.41186C2.36714 8.98999 1.98544 8.45428 1.77785 7.80472C1.99883 7.8382 2.20307 7.85495 2.39057 7.85495C2.67852 7.85495 2.96312 7.81812 3.24437 7.74445C2.49437 7.59044 1.8716 7.21878 1.37606 6.6295C0.887224 6.03352 0.642805 5.34378 0.642805 4.5603V4.52012C1.09816 4.77459 1.587 4.91186 2.10932 4.93195C1.66736 4.63731 1.3158 4.25227 1.05464 3.77682C0.793475 3.30137 0.662894 2.78575 0.662894 2.22994C0.662894 1.64066 0.810216 1.0949 1.10486 0.592669C1.91513 1.59044 2.8995 2.39066 4.05798 2.99334C5.22316 3.58932 6.4687 3.92079 7.79459 3.98776C7.74102 3.73329 7.71423 3.48553 7.71423 3.24445C7.71423 2.34713 8.02897 1.58374 8.65843 0.954275C9.29459 0.318115 10.0613 3.45707e-05 10.9587 3.45707e-05C11.8962 3.45707e-05 12.6863 0.341552 13.3292 1.02459C14.0591 0.883963 14.7455 0.622802 15.3883 0.241106C15.1406 1.0112 14.6651 1.60718 13.962 2.02905C14.5848 1.96209 15.2075 1.79468 15.8303 1.52682Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  <div className="w-6 h-6 flex items-center justify-center">
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 9 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M8.67859 0.12043V2.77222H7.10158C6.52569 2.77222 6.13729 2.89275 5.9364 3.13382C5.73551 3.37489 5.63506 3.7365 5.63506 4.21865V6.11708H8.57814L8.1864 9.0903H5.63506V16.7142H2.5614V9.0903H1.74865e-05V6.11708H2.5614V3.92735C2.5614 2.68181 2.90962 1.71753 3.60604 1.03449C4.30247 0.34476 5.22993 -0.000105858 6.38841 -0.000105858C7.37279 -0.000105858 8.13618 0.0400729 8.67859 0.12043Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                  <div className="w-6 h-6 flex items-center justify-center">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M14.4342 7.53345C14.4342 8.9263 14.1429 10.1685 13.5603 11.26C12.9777 12.3448 12.1473 13.1919 11.0692 13.8013C9.99107 14.4174 8.75558 14.7254 7.36272 14.7254C6.36496 14.7254 5.41071 14.5312 4.5 14.1428C3.58929 13.7544 2.8058 13.2321 2.14955 12.5759C1.4933 11.9196 0.970982 11.1361 0.582589 10.2254C0.194196 9.3147 0 8.36046 0 7.36269C0 6.36492 0.194196 5.41068 0.582589 4.49996C0.970982 3.58925 1.4933 2.80577 2.14955 2.14952C2.8058 1.49327 3.58929 0.970947 4.5 0.582554C5.41071 0.194161 6.36496 -3.56436e-05 7.36272 -3.56436e-05C9.2779 -3.56436e-05 10.9219 0.642822 12.2946 1.92854L10.2958 3.84706C9.51228 3.09037 8.5346 2.71202 7.36272 2.71202C6.53906 2.71202 5.77567 2.91961 5.07254 3.33479C4.37612 3.74996 3.82366 4.31581 3.41518 5.03233C3.0067 5.74215 2.80246 6.51894 2.80246 7.36269C2.80246 8.20644 3.0067 8.98657 3.41518 9.70309C3.82366 10.4129 4.37612 10.9754 5.07254 11.3906C5.77567 11.8058 6.53906 12.0134 7.36272 12.0134C7.91853 12.0134 8.42746 11.9363 8.88951 11.7823C9.35826 11.6283 9.7433 11.4375 10.0446 11.2098C10.346 10.9754 10.6071 10.7109 10.8281 10.4163C11.0558 10.1216 11.2199 9.84371 11.3203 9.58255C11.4275 9.32139 11.5011 9.07363 11.5413 8.83925H7.36272V6.308H14.3136C14.394 6.72988 14.4342 7.13836 14.4342 7.53345ZM23.1429 6.308V8.41738H21.0435V10.5167H18.9342V8.41738H16.8348V6.308H18.9342V4.20867H21.0435V6.308H23.1429Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-[2px] opacity-30 bg-white"></div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
          <nav className="flex flex-wrap justify-center md:justify-start gap-x-4 md:gap-x-8 gap-y-2">
            {[
              { name: tNav("aboutUs"), link: "#" },
              { name: tNav("ourStrategy"), link: "#" },
              { name: tNav("ourAdvantages"), link: "#" },
              { name: tNav("socialResponsibility"), link: "#" },
              { name: tNav("ourServices"), link: "#" },
            ].map((item) => (
              <a
                key={item.name}
                href={item.link}
                className="text-white text-[14px] md:text-[16px] font-normal hover:text-white transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="text-white text-[14px] md:text-[16px] font-normal">
            {t("rights")}
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterNew() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const t = testimonials[currentIndex];
  const tTestimonials = useTranslations("testimonials");

  return (
    <section className="w-full bg-[#4B2615] py-[64px] md:py-[80px] lg:py-[160px] px-4 sm:px-6 lg:px-[100px] flex flex-col items-center justify-center min-h-[800px]">
      <div className="h-[100px]"></div>
      <div className="w-full lg:w-[80%] mx-auto flex flex-col">
        <div className="w-full mb-14 md:mb-20 lg:mb-32">
          <h2 className="text-white font-bold text-[22px] sm:text-[24px] md:text-[28px] lg:text-[40px] leading-tight">
            {tTestimonials("title")}
          </h2>
          <br />
          <p className="mt-4 md:mt-8 text-white opacity-70 text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] max-w-[570px]">
            {tTestimonials("description")}
          </p>
        </div>
        <div className="h-[70px]"></div>

        <div className="w-full flex flex-col lg:flex-row items-center lg:items-stretch gap-10 md:gap-12 lg:gap-16">
          <div className="w-full max-w-[400px] aspect-square bg-[#643F2E] overflow-hidden shadow-2xl">
            <img
              src={t.image}
              alt={t.name}
              className="w-full h-full object-cover origin-top"
              style={{ objectPosition: "center 15%" }}
            />
          </div>

          <div className="flex flex-col justify-between flex-1 py-2 md:py-4 lg:py-6 min-w-0">
            <p className="text-white opacity-60 text-[15px] sm:text-[16px] md:text-[18px] lg:text-[28px] leading-[1.6] font-light italic">
              &quot;{t.quote}&quot;
            </p>
            <div className="h-[30px]"></div>
            <div className="mt-8 md:mt-10 lg:mt-16 flex flex-row items-end justify-between w-full gap-6">
              <div className="text-left min-w-0">
                <div className="text-white font-bold text-[18px] sm:text-[20px] md:text-[22px] lg:text-[24px] tracking-tight">
                  {t.name}
                </div>
                <div className="mt-2 text-white text-[11px] sm:text-[12px] md:text-[13px] lg:text-[14px] tracking-[0.25em] font-medium">
                  {t.position}
                </div>
              </div>

              <div className="flex gap-4 md:gap-6 shrink-0">
                <button className="w-[52px] h-[52px] md:w-[64px] md:h-[64px] lg:w-[80px] lg:h-[80px] rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-all">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M19 12H5"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 19L5 12L12 5"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button className="w-[52px] h-[52px] md:w-[64px] md:h-[64px] lg:w-[80px] lg:h-[80px] rounded-full bg-white flex items-center justify-center hover:bg-gray-100 transition-all shadow-2xl">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M5 12H19"
                      stroke="#000000"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 5L19 12L12 19"
                      stroke="#000000"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-[100px]"></div>
    </section>
  );
}

export default function Footer() {
  return (
    <>
      <FooterNew />
      <div className="h-[25px]"></div>
      <MiniFooter />
    </>
  );
}
