import { getTranslations } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchModal from '@/components/SearchModal';
import { placeholderServices, placeholderTeamMembers } from '@/lib/placeholder-data';

export default async function SearchPage({
    params,
    searchParams,
}: {
    params: Promise<{ locale: string }>;
    searchParams: Promise<{ q?: string }>;
}) {
    const { locale } = await params;
    const { q: query } = await searchParams;
    const t = await getTranslations('search');

    const filteredServices = query
        ? placeholderServices.filter((s) =>
            s.title.toLowerCase().includes(query.toLowerCase())
        )
        : [];

    const filteredTeam = query
        ? placeholderTeamMembers.filter((m) =>
            m.name.toLowerCase().includes(query.toLowerCase())
        )
        : [];

    return (
        <main className="min-h-screen bg-white">
            <Header />
            <SearchModal />
            <div className="pt-32 pb-20 container mx-auto px-4">
                <h1 className="text-3xl font-bold text-brown-700 mb-8">
                    {t('title')}: "{query}"
                </h1>

                {filteredServices.length === 0 && filteredTeam.length === 0 ? (
                    <p className="text-gray-500">{t('noResults')}</p>
                ) : (
                    <div className="space-y-12">
                        {filteredServices.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-semibold text-brown-600 mb-4">{t('services')}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {filteredServices.map((service) => (
                                        <div key={service.id} className="p-6 border border-brown-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                            <h3 className="text-xl font-bold text-brown-700 mb-2">{service.title}</h3>
                                            <p className="text-gray-600 mb-4">{service.description}</p>
                                            <a href={`/${locale}/services/${service.id}`} className="text-brown-500 font-medium hover:underline">
                                                Read More
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {filteredTeam.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-semibold text-brown-600 mb-4">{t('teamMembers')}</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {filteredTeam.map((member) => (
                                        <div key={member.id} className="p-6 border border-brown-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                                            <h3 className="text-xl font-bold text-brown-700 mb-2">{member.name}</h3>
                                            <p className="text-gray-600 mb-4">{member.position}</p>
                                            <a href={`/${locale}/team#${member.id}`} className="text-brown-500 font-medium hover:underline">
                                                View Profile
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                )}
            </div>
            <Footer />
        </main>
    );
}
