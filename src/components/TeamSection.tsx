"use client";
import { placeholderTeamMembers } from "@/lib/placeholder-data";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { BsEnvelope, BsTelephone, BsWhatsapp } from "react-icons/bs";

export default function TeamSection() {
  const t = useTranslations("team");
  const [currentIndex, setCurrentIndex] = useState(0);
  const teamMembers = placeholderTeamMembers;
  const itemsPerPage = 3;

  const handleNext = () => {
    if (currentIndex + itemsPerPage < teamMembers.length) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const visibleMembers = teamMembers.slice(
    currentIndex,
    currentIndex + itemsPerPage,
  );

  return (
    <section
      id="team"
      className="py-16 md:py-24 bg-[#F3F3F3] w-full flex justify-center overflow-hidden"
    >
      <div className="max-w-7xl w-full px-4 relative flex flex-col items-center">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="absolute left-4 lg:left-8 top-[60%] -translate-y-1/2 z-10 p-2 hover:opacity-60 transition-opacity"
        >
          <ChevronLeft
            size={"38px"}
            strokeWidth={2.5}
            className="!text-black opacity-76 drop-shadow-sm"
          />
        </button>

        <button
          onClick={handleNext}
          disabled={currentIndex + itemsPerPage >= teamMembers.length}
          className="absolute right-4 lg:right-8 top-[60%] -translate-y-1/2 z-10 p-2 hover:opacity-60 transition-opacity"
        >
          <ChevronRight
            size={"38px"}
            strokeWidth={2.5}
            className="!text-black opacity-76 drop-shadow-sm"
          />
        </button>
        <div className="h-[100px]"></div>
        <div className="text-center mb-12 md:mb-20">
          <h2 className="text-[32px] md:text-[42px] font-bold text-[#4B2615] mb-4">
            {t("title")}
          </h2>
          <div className="h-[15px]"></div>
          <p className="text-[#1E1E1E] opacity-70 max-w-3xl mx-auto text-[16px] md:text-[18px] font-medium leading-relaxed px-4">
            {t("description")}
          </p>
        </div>
        <div className="h-[75px]"></div>
        <div className="flex flex-row flex-wrap justify-center items-start gap-8 md:gap-16 lg:gap-10 w-full px-4 md:px-8">
          {visibleMembers.map((member) => (
            <div
              key={member.id}
              className="flex flex-col items-center w-full md:w-[269px]"
            >
              <div className="w-[269px] h-[184px] bg-[#643F2E] overflow-hidden relative">
                <img
                  src="/images/guy.png"
                  alt={t(`members.${member.id}.name` as any)}
                  className="w-full h-full object-cover -mt-8"
                />
              </div>
              <div className="h-[12px]"></div>
              <h3 className="text-[22px] font-semibold text-[#4B2615] mt-5 text-center">
                {t(`members.${member.id}.name` as any)}
              </h3>
              <div className="h-[18px]"></div>
              <p className="text-[14px] font-semibold text-[#15143966] uppercase tracking-[0.35em] mt-2 text-center">
                {t(`members.${member.id}.position` as any)}
              </p>
              <div className="h-[25px]"></div>
              <div className="flex justify-center items-center gap-6 mt-5">
                <a
                  href={member.social?.whatsapp || "#"}
                  className="hover:opacity-60 transition-opacity"
                >
                  <BsWhatsapp size={20} className="text-black" />
                </a>
                <a
                  href={member.social?.phone || "#"}
                  className="hover:opacity-60 transition-opacity"
                >
                  <BsTelephone size={20} className="text-black" />
                </a>
                <a
                  href={member.social?.email || "#"}
                  className="hover:opacity-60 transition-opacity"
                >
                  <BsEnvelope size={20} className="text-black" />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="h-[100px]"></div>
      </div>
    </section>
  );
}
