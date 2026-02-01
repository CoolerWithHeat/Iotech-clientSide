export interface Service {
    id: string;
    title: string;
    description: string;
    slug: string;
}

export interface TeamMember {
    id: string;
    name: string;
    position: string;
    image: string;
    social: {
        whatsapp?: string;
        phone?: string;
        email?: string;
    };
}

export interface Testimonial {
    id: string;
    clientName: string;
    clientImage: string;
    quote: string;
    rating?: number;
}

export interface HeroSlide {
    id: string;
    title: string;
    description: string;
    backgroundImage: string;
    backgroundVideo?: string;
    personImage: string;
    ctaText: string;
    ctaLink: string;
}

export interface SubscriberData {
    email: string;
}
