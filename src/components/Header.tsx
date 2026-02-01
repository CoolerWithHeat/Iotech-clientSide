"use client";

import type { RootState } from "@/store";
import {
  setHeroGlow,
  toggleMobileMenu,
  toggleSearch,
} from "@/store/slices/uiSlice";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiMenu, FiX } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

export default function Header() {
  const t = useTranslations("nav");
  const servicesT = useTranslations("services");
  const dispatch = useDispatch();
  const pathname = usePathname();
  const router = useRouter();


  type Service = {
    id: number;
    title: string;
    slug: string;
  };

  const [services, setServices] = useState<Service[]>([]);
  const [servicesLoading, setServicesLoading] = useState(false);
  const [servicesError, setServicesError] = useState<string | null>(null);

  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const servicesBtnRef = useRef<HTMLButtonElement | null>(null);
  const servicesPanelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadServices() {
      try {
        setServicesLoading(true);
        setServicesError(null);

        const base = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
        const res = await fetch(`${base}/api/services?pagination[pageSize]=100`, {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`Failed to load services (${res.status})`);
        }

        const json = await res.json();

        // Your Strapi response is flat: { data: [{ id, title, slug, ... }], meta: ... }
        const items: Service[] = Array.isArray(json?.data)
          ? json.data.map((s: any) => ({
            id: s.id,
            title: String(s.title ?? ""),
            slug: String(s.slug ?? ""),
          }))
          : [];

        // Sort by title so it looks stable in the menu
        items.sort((a, b) => a.title.localeCompare(b.title));

        if (!cancelled) setServices(items);
      } catch (err: any) {
        if (!cancelled) setServicesError(err?.message ?? "Failed to load services");
      } finally {
        if (!cancelled) setServicesLoading(false);
      }
    }

    loadServices();
    return () => {
      cancelled = true;
    };
  }, []);


  const { isMobileMenuOpen, isSearchOpen } = useSelector(
    (state: RootState) =>
      state.ui as {
        isMobileMenuOpen: boolean;
        isSearchOpen: boolean;
      },
  );
  useEffect(() => {
    setTimeout(() => {
      dispatch(setHeroGlow(0.55));
    }, 0);
  }, []);
  useEffect(() => {
    const glow = isSearchOpen ? 0 : 0.55;
    dispatch(setHeroGlow(glow));
  }, [isSearchOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;

      if (
        servicesBtnRef.current?.contains(target) ||
        servicesPanelRef.current?.contains(target)
      ) {
        return;
      }

      setIsServicesOpen(false);
    }

    if (isServicesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isServicesOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentLocale = pathname.startsWith("/ar") ? "ar" : "en";
  const isRTL = currentLocale === "ar";

  const navLinks = [
    { label: t("home"), href: `/${currentLocale}` },
    { label: t("aboutUs"), href: `/${currentLocale}/about` },
    {
      label: t("services"),
      href: `/${currentLocale}/services`,
      hasDropdown: true,
    },
    { label: t("blog"), href: `/${currentLocale}/blog` },
    { label: t("ourTeam"), href: `/${currentLocale}/team` },
    { label: t("contactUs"), href: `/${currentLocale}/contact` },
  ];


  const splitIntoColumns = <T,>(items: readonly T[], colCount: number) => {
    const cols: T[][] = Array.from({ length: colCount }, () => []);
    items.forEach((item, i) => {
      cols[i % colCount].push(item);
    });
    return cols;
  };

  const servicesCols2 = splitIntoColumns(services, 2);
  const servicesCols4 = splitIntoColumns(services, 4);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${isServicesOpen ? "bg-[#4b2616]" : isScrolled ? "bg-black/10 backdrop-blur-md border-b border-white/5" : "bg-transparent"}
      `}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="relative flex items-center justify-between h-24">
          <nav
            className={`
              hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-x-8
              transition-all duration-1000 ease-in-out
              ${isSearchOpen ? "opacity-0 pointer-events-none blur-[2px]" : "opacity-100"}
            `}
            dir={isRTL ? "rtl" : "ltr"}
            aria-hidden={isSearchOpen}
          >
            {navLinks.map((link) => (
              <div key={link.label} className="relative">
                {link.hasDropdown ? (
                  <div className="relative">
                    <button
                      ref={servicesBtnRef}
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setIsServicesOpen((v) => !v);
                      }}
                      className="text-white/90 hover:text-white transition-colors flex items-center gap-1.5 text-sm font-medium whitespace-nowrap"
                      aria-expanded={isServicesOpen}
                      aria-haspopup="true"
                    >
                      {link.label}
                      <FiChevronDown
                        className={`transition-transform duration-300 ${isServicesOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                  </div>
                ) : (
                  <a
                    href={link.href}
                    className="text-white/90 hover:text-white transition-colors text-sm font-medium relative whitespace-nowrap"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-500 transition-all duration-300 group-hover:w-full" />
                  </a>
                )}
              </div>
            ))}
          </nav>

          <div
            ref={servicesPanelRef}
            className={`
              fixed left-1/2 top-[96px] z-[9999] -translate-x-1/2
              transition-all duration-200
              ${isServicesOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
              }
            `}
          >
            <div
              className="
                !w-screen lg:!w-[80vw] !max-w-none
                bg-[#4b2616]
                border-0 shadow-none
                rounded-t-none rounded-b-2xl
                -mt-px
                py-10
              "
            >
              <div className="max-w-[1280px] mx-auto px-10 md:px-12">
                <div className="flex justify-center">
                  <div
                    className={`
                      lg:hidden
                      inline-grid
                      grid-cols-[repeat(2,auto)]
                      gap-x-5 gap-y-8
                      ${isRTL ? "text-right" : "text-left"}
                    `}
                    dir={isRTL ? "rtl" : "ltr"}
                  >
                    {servicesCols4.map((col, colIdx) => (
                      <div key={colIdx} className="flex flex-col">
                        {col.map((service) => (
                          <a
                            key={service.id}
                            href={`/${currentLocale}/services/${service.slug}`}
                            onClick={() => setIsServicesOpen(false)}
                            className="
      text-white/90 hover:text-white
      text-[15px]
      leading-[1.9]
      py-3
      transition-colors
      block !mb-6
    "
                          >
                            {service.title}
                          </a>
                        ))}

                      </div>
                    ))}

                  </div>

                  <div
                    className={`
                      hidden lg:inline-grid
                      grid-cols-[repeat(4,auto)]
                      gap-x-6 gap-y-10
                      ${isRTL ? "text-right" : "text-left"}
                    `}
                    dir={isRTL ? "rtl" : "ltr"}
                  >
                    {servicesCols4.map((col, colIdx) => (
                      <div key={colIdx} className="flex flex-col">
                        {col.map((service) => (
                          <a
                            key={service.id}
                            href={`/${currentLocale}/services/${service.slug}`}
                            onClick={() => setIsServicesOpen(false)}
                            className="
      text-white/90 hover:text-white
      text-[15px]
      leading-[1.9]
      py-3
      transition-colors
      block !mb-6
    "
                          >
                            {service.title}
                          </a>
                        ))}

                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[50px] lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2">
            <div
              className={`
                relative h-[40px]
                transition-[width] duration-300 ease-out
                ${isSearchOpen ? "w-[calc(100vw-120px)] lg:w-[420px]" : "w-[40px]"}
              `}
            >
              <button
                onClick={() => dispatch(toggleSearch())}
                className={`
                  absolute inset-0
                  flex items-center justify-center
                  rounded-full
                  text-white/85 hover:text-white
                  transition-all duration-300 ease-out
                  ${isSearchOpen ? "opacity-0 scale-95 pointer-events-none" : "opacity-100"}
                `}
                aria-label="Open search"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9.5 19C4.262 19 0 14.738 0 9.5C0 4.262 4.262 0 9.5 0C14.738 0 19 4.262 19 9.5C19 14.738 14.738 19 9.5 19ZM9.5 1.5C5.089 1.5 1.5 5.089 1.5 9.5C1.5 13.911 5.089 17.5 9.5 17.5C13.911 17.5 17.5 13.911 17.5 9.5C17.5 5.089 13.911 1.5 9.5 1.5Z"
                    fill="white"
                  />
                  <path
                    d="M23.25 24C23.1516 24.0002 23.054 23.9809 22.963 23.9432C22.872 23.9054 22.7894 23.8499 22.72 23.78L15.16 16.22C15.0904 16.1503 15.0351 16.0676 14.9974 15.9766C14.9597 15.8856 14.9403 15.788 14.9403 15.6895C14.9403 15.591 14.9597 15.4934 14.9974 15.4024C15.0351 15.3114 15.0904 15.2286 15.16 15.159C15.2297 15.0893 15.3124 15.0341 15.4034 14.9963C15.4945 14.9586 15.592 14.9392 15.6905 14.9392C15.7891 14.9392 15.8866 14.9586 15.9777 14.9963C16.0687 15.0341 16.1514 15.0893 16.221 15.159L23.781 22.719C23.8862 22.8239 23.9579 22.9576 23.9869 23.1033C24.016 23.249 24.0011 23.4 23.9442 23.5372C23.8874 23.6744 23.791 23.7916 23.6674 23.874C23.5439 23.9564 23.3986 24.0003 23.25 24Z"
                    fill="white"
                  />
                </svg>
              </button>

              {/* OPEN INPUT */}
              <div
                className={`
                  absolute inset-0
                  transition-all duration-300 ease-out
                  ${isSearchOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-3 pointer-events-none"}
                `}
              >
                <div className="flex items-center h-[40px] border border-white/70 rounded-md bg-transparent overflow-hidden">
                  <div className="w-[44px] h-full flex items-center justify-center text-white shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M10.5 19a8.5 8.5 0 1 1 0-17 8.5 8.5 0 0 1 0 17Z"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M20 20l-4.2-4.2"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <input
                    autoFocus
                    type="text"
                    placeholder="Search for services or team members..."
                    className="flex-1 h-full bg-transparent text-white placeholder-white/50 text-[14px] outline-none pr-2"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        const val = (
                          e.currentTarget as HTMLInputElement
                        ).value.trim();
                        if (val) {
                          router.push(
                            `/${currentLocale}/search/${encodeURIComponent(val)}`,
                          );
                          dispatch(toggleSearch());
                        }
                      }
                    }}
                  />

                  <button
                    onClick={() => dispatch(toggleSearch())}
                    className="w-[44px] h-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                    aria-label="Close search"
                  >
                    <FiX size={18} />
                  </button>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="
                hidden md:inline-flex items-center justify-center
                h-[40px] w-[135px]
                border border-white/70
                text-white
                text-[14px]
                font-medium
                rounded-md
                hover:bg-white/10
                transition-colors duration-200
                leading-none
                shrink-0
                cursor-default
              "
            >
              {t("bookAppointment")}
            </button>

            {/* Mobile Menu */}
            <button
              onClick={() => dispatch(toggleMobileMenu())}
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-full"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-brown-600">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white hover:text-brown-200 transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                className="px-6 py-2 border border-white text-white hover:bg-white hover:text-brown-700 transition-all rounded text-center cursor-default"
              >
                {t("bookAppointment")}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
