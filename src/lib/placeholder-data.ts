import type { HeroSlide, TeamMember, Testimonial, Service } from './types';

export const placeholderHeroSlides: HeroSlide[] = [
    {
        id: '1',
        title: 'Legal Excellence',
        description: 'Providing comprehensive legal services with expertise and dedication to our clients',
        backgroundImage: '/images/main.jpg',
        personImage: '/images/guy.png',
        ctaText: 'Read More',
        ctaLink: '#',
    },
    {
        id: '2',
        title: 'Professional Advocacy',
        description: 'We represent your interests with integrity and high professional standards.',
        backgroundImage: '/images/main.jpg',
        personImage: '/images/guy.png',
        ctaText: 'Learn More',
        ctaLink: '#',
    },
    {
        id: '3',
        title: 'Professional Advocacy',
        description: 'We represent your interests with integrity and high professional standards.',
        backgroundImage: '/images/main.jpg',
        personImage: '/images/guy.png',
        ctaText: 'Learn More',
        ctaLink: '#',
    },
    {
        id: '4',
        title: 'Professional Advocacy',
        description: 'We represent your interests with integrity and high professional standards.',
        backgroundImage: '/images/main.jpg',
        personImage: '/images/guy.png',
        ctaText: 'Learn More',
        ctaLink: '#',
    },
];


export const placeholderTeamMembers: TeamMember[] = [
    {
        id: '1',
        name: 'Name Here',
        position: 'POSITION HERE',
        image: '/images/team-1.jpg',
        social: {
            whatsapp: 'https://wa.me/1234567890',
            phone: 'tel:+1234567890',
            email: 'mailto:team@example.com',
        },
    },
    {
        id: '2',
        name: 'Name Here',
        position: 'POSITION HERE',
        image: '/images/team-2.jpg',
        social: {
            whatsapp: 'https://wa.me/1234567890',
            phone: 'tel:+1234567890',
            email: 'mailto:team@example.com',
        },
    },
    {
        id: '3',
        name: 'Name Here',
        position: 'POSITION HERE',
        image: '/images/team-3.jpg',
        social: {
            whatsapp: 'https://wa.me/1234567890',
            phone: 'tel:+1234567890',
            email: 'mailto:team@example.com',
        },
    },
];

export const placeholderTestimonials: Testimonial[] = [
    {
        id: '1',
        clientName: 'Mohammed Saif',
        clientImage: '/images/client-1.jpg',
        quote: 'With the help of the hospitable staff of Al Safar and Partners I was able to get my work done without any hassle. The help I received helped me a great deal to overcome the issues that I faced. I was always updated about my case and my queries never went unanswered.',
        rating: 5,
    },
];

export const placeholderServices: Service[] = [
    { id: '1', title: 'Legal Consultation Services', description: 'Expert legal consultation', slug: 'legal-consultation' },
    { id: '2', title: 'Foreign Investment Services', description: 'Investment advisory', slug: 'foreign-investment' },
    { id: '3', title: 'Contracts', description: 'Contract drafting and review', slug: 'contracts' },
    { id: '4', title: 'Notarization', description: 'Notary services', slug: 'notarization' },
    { id: '5', title: 'Insurance', description: 'Insurance consultation', slug: 'insurance' },
    { id: '6', title: 'Defense in All Cases', description: 'Legal defense services', slug: 'defense' },
    { id: '7', title: 'Banks and Financial Institutions', description: 'Banking law', slug: 'banking' },
    { id: '8', title: 'Corporate Governance Services', description: 'Governance consulting', slug: 'corporate-governance' },
    { id: '9', title: 'Companies Liquidation', description: 'Liquidation services', slug: 'liquidation' },
    { id: '10', title: 'Internal Regulations for Companies', description: 'Internal regulations', slug: 'regulations' },
    { id: '11', title: 'Services for Companies and Institutions', description: 'Corporate services', slug: 'corporate-services' },
    { id: '12', title: 'Arbitration', description: 'Arbitration services', slug: 'arbitration' },
    { id: '13', title: 'Intellectual Property', description: 'IP protection', slug: 'intellectual-property' },
    { id: '14', title: 'Corporate Restructuring and Reorganization', description: 'Restructuring services', slug: 'restructuring' },
    { id: '15', title: 'Establishing National and Foreign Companies', description: 'Company formation', slug: 'company-formation' },
    { id: '16', title: 'Commercial Agencies', description: 'Agency services', slug: 'commercial-agencies' },
    { id: '17', title: 'Supporting Vision 2030', description: 'Vision 2030 support', slug: 'vision-2030' },
    { id: '18', title: 'Estates', description: 'Estate planning', slug: 'estates' },
];
