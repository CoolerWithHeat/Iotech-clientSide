"use client";
import React, { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

type Tab = "team" | "services";

type Service = {
  id: number;
  title: string;
  slug: string;
};

type Team = {
  id: number;
  name: string;
  slug: string;
};

const PAGE_SIZE = 5;

const SearchResults: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("search");

  // ✅ robust locale detection
  const currentLocale = pathname.startsWith("/ar") ? "ar" : "en";

  // ✅ robust term extraction even if useParams keys are wrong
  // supports: /en/search/<term> (and anything after)
  const term = useMemo(() => {
    const parts = pathname.split("/search/");
    if (parts.length < 2) return "";
    const after = parts[1] ?? "";
    const raw = after.split("/")[0] ?? "";
    return decodeURIComponent(raw).trim();
  }, [pathname]);

  const base = useMemo(
    () => process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337",
    [],
  );

  const [tab, setTab] = useState<Tab>("services");
  const [page, setPage] = useState(1);

  const [services, setServices] = useState<Service[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [pageCount, setPageCount] = useState(1);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // reset page when term or tab changes
  useEffect(() => {
    setPage(1);
  }, [term, tab]);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      if (!term) return;

      try {
        setLoading(true);
        setError(null);

        const q = encodeURIComponent(term);

        const url =
          tab === "services"
            ? `${base}/api/services?filters[title][$containsi]=${q}&pagination[page]=${page}&pagination[pageSize]=${PAGE_SIZE}`
            : `${base}/api/teams?filters[name][$containsi]=${q}&pagination[page]=${page}&pagination[pageSize]=${PAGE_SIZE}`;

        const res = await fetch(url, { cache: "no-store" });
        if (!res.ok) throw new Error(`Strapi request failed (${res.status})`);

        const json = await res.json();
        const items = Array.isArray(json?.data) ? json.data : [];
        const pc = Number(json?.meta?.pagination?.pageCount ?? 1) || 1;

        if (cancelled) return;

        setPageCount(pc);

        if (tab === "services") {
          setServices(
            items.map((s: any) => ({
              id: s.id,
              title: String(s.title ?? ""),
              slug: String(s.slug ?? ""),
            })),
          );
          setTeams([]);
        } else {
          setTeams(
            items.map((t: any) => ({
              id: t.id,
              name: String(t.name ?? ""),
              slug: String(t.slug ?? ""),
            })),
          );
          setServices([]);
        }
      } catch (e: any) {
        if (!cancelled) setError(e?.message ?? "Something went wrong");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [base, term, tab, page]);

  const results =
    tab === "services"
      ? services.map((s) => ({ id: s.id, title: s.title, slug: s.slug }))
      : teams.map((t) => ({ id: t.id, title: t.name, slug: t.slug }));

  const canPrev = page > 1;
  const canNext = page < pageCount;

  return (
    <>
      <div className="h-[75px]"></div>

      <div
        className="flex min-h-screen w-full bg-white
                    max-[500px]:flex-col max-[500px]:p-[12px] max-[500px]:gap-[12px]
                    min-[501px]:flex-row min-[501px]:p-[25px] min-[501px]:gap-[25px]
                    justify-center"
      >
        {/* LEFT */}
        <div className="shrink-0 relative min-[501px]:w-[20%] w-full h-[180px] min-[501px]:min-h-[300px] flex justify-center">
          <div
            className="
              w-[150px] h-[170px]
              bg-white/80 backdrop-blur-sm
              border border-white/20
              shadow-lg
              translate-y-[25px] min-[501px]:translate-y-[150px]
              flex flex-col items-center justify-center gap-4
            "
          >
            <button
              type="button"
              onClick={() => setTab("team")}
              className={`text-[#4B2615] text-[20px] font-bold text-lg hover:underline decoration-1 underline-offset-4 transition-all ${tab === "team" ? "underline" : ""
                }`}
            >
              {t('teamMembers')}
            </button>

            <button
              type="button"
              onClick={() => setTab("services")}
              className={`text-[#4B2615] text-[20px] font-bold text-lg hover:underline decoration-1 underline-offset-4 transition-all ${tab === "services" ? "underline" : ""
                }`}
            >
              {t('services')}
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div
          className="flex-1 flex flex-col
                      min-[501px]:pt-[25px] min-[501px]:pb-[25px] min-[501px]:px-[25px]
                      max-[500px]:pt-[12px] max-[500px]:pb-[12px] max-[500px]:px-[12px]"
        >
          <main style={{ padding: 30 }} className="flex flex-col h-full">
            {/* Back */}
            <button
              type="button"
              onClick={() => router.back()}
              className="group inline-flex items-center gap-2 text-[14px] font-bold text-[#4B2615] hover:opacity-75 transition-colors mb-6"
            >
              <span className="transition-transform group-hover:-translate-x-1">
                <svg width="10" height="17" viewBox="0 0 10 17" fill="none">
                  <path
                    d="M0.168066 8.73953C0.0564511 8.62793 0.000638442 8.49959 0.000627897 8.3545C0.000617352 8.20941 0.0564114 8.08106 0.16801 7.96944L7.96878 0.167535C8.08038 0.0559194 8.20873 0.000106525 8.35382 9.59798e-05C8.4989 8.54345e-05 8.62726 0.0558797 8.73887 0.167479L9.57599 1.00447C9.6876 1.11607 9.74341 1.24441 9.74343 1.3895C9.74344 1.53459 9.68764 1.66295 9.57604 1.77456L2.99728 8.35428L9.577 14.933C9.68861 15.0446 9.74443 15.173 9.74444 15.3181C9.74445 15.4632 9.68865 15.5915 9.57705 15.7031L8.74006 16.5402C8.62846 16.6519 8.50012 16.7077 8.35503 16.7077C8.20994 16.7077 8.08159 16.6519 7.96997 16.5403L0.168066 8.73953Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span>{t('back')}</span>
            </button>

            {/* optional debug line (keep until it works, then delete) */}
            <div className="h-[15px]"></div>
            <div className="text-xs text-[#4B2615]/60 mb-4">
              {t('query')}: <span className="font-semibold">{term || "(empty)"}</span>
            </div>
            <div className="h-[15px]"></div>

            {/* LOADING/ERROR */}
            {loading && (
              <div className="text-[#4B2615] text-sm opacity-70">{t('loading')}</div>
            )}
            {error && <div className="text-red-600 text-sm">{error}</div>}

            {/* ✅ RESULTS USING YOUR EXISTING CARD DESIGN */}
            {!loading && !error && (
              <div className="flex flex-col gap-[15px] w-full min-h-[100px] p-4">
                {results.length === 0 ? (
                  <div className="text-[#4B2615] text-sm opacity-70">
                    {t('noResults')}
                  </div>
                ) : (
                  results.map((r) => (
                    <div key={r.id} style={{ padding: 4 }} className="w-full min-h-[100px]">
                      {/* Title */}
                      <p className="text-[#4B2615]">{r.title}</p>

                      <div className="h-[20px]"></div>

                      {/* Read more */}
                      <div className="flex items-center">
                        <a
                          href={
                            tab === "services"
                              ? `/${currentLocale}/services/${r.slug}`
                              : `/${currentLocale}/team/${r.slug}`
                          }
                          className="
                            text-[16px]
                            font-[500]
                            text-[#4B2615]
                            underline
                            underline-offset-[3px]
                            decoration-1
                            hover:opacity-80
                            transition-opacity
                          "
                        >
                          {t('readMore')}
                        </a>
                      </div>

                      <div className="h-[60px]"></div>
                      <hr className="border-[#97979780]" />
                    </div>
                  ))
                )}
              </div>
            )}

            <div className="flex-1"></div>

            {/* Pagination Section (kept same styling, but made functional) */}
            <div className="flex flex-col items-end w-full max-w-[250px] self-end mt-auto gap-2">
              <span className="text-[#9CA3AF] text-sm">{t('pagination')}</span>
              <div className="flex items-center justify-between w-full text-[#4B2615] text-lg font-medium">
                <button
                  type="button"
                  disabled={!canPrev}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="hover:opacity-60 transition-opacity disabled:opacity-30 disabled:hover:opacity-30"
                >
                  <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                    <path
                      d="M7 13L1 7L7 1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  className="border-b-[3px] border-[#4B2615] px-1 pb-1"
                >
                  {page}
                </button>

                <button
                  type="button"
                  disabled={!canNext}
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                  className="hover:opacity-60 transition-opacity disabled:opacity-30 disabled:hover:opacity-30"
                >
                  <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
                    <path
                      d="M1 13L7 7L1 1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              <div className="text-[#9CA3AF] text-xs">
                {t('page')} {page} {t('of')} {pageCount}
              </div>
            </div>
          </main>
        </div>
      </div>

      <div className="h-[75px]"></div>
    </>
  );
};

export default SearchResults;
