import axios from 'axios';
import type { Service, TeamMember, Testimonial, HeroSlide, SubscriberData } from './types';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add authorization token if available
if (process.env.NEXT_PUBLIC_STRAPI_API_TOKEN) {
    api.defaults.headers.common['Authorization'] = `Bearer ${process.env.NEXT_PUBLIC_STRAPI_API_TOKEN}`;
}

export const apiService = {
    // Services
    async getServices(): Promise<Service[]> {
        try {
            const response = await api.get('/api/services');
            return response.data.data || [];
        } catch (error) {
            console.error('Error fetching services:', error);
            return [];
        }
    },

    async getServiceBySlug(slug: string): Promise<Service | null> {
        try {
            const response = await api.get(`/api/services?filters[slug][$eq]=${slug}`);
            return response.data.data[0] || null;
        } catch (error) {
            console.error('Error fetching service:', error);
            return null;
        }
    },

    // Team Members
    async getTeamMembers(): Promise<TeamMember[]> {
        try {
            const response = await api.get('/api/team-members');
            return response.data.data || [];
        } catch (error) {
            console.error('Error fetching team members:', error);
            return [];
        }
    },

    // Testimonials
    async getTestimonials(): Promise<Testimonial[]> {
        try {
            const response = await api.get('/api/testimonials');
            return response.data.data || [];
        } catch (error) {
            console.error('Error fetching testimonials:', error);
            return [];
        }
    },

    // Hero Slides
    async getHeroSlides(): Promise<HeroSlide[]> {
        try {
            const response = await api.get('/api/hero-slides');
            return response.data.data || [];
        } catch (error) {
            console.error('Error fetching hero slides:', error);
            return [];
        }
    },

    // Search
    async search(query: string): Promise<{ services: Service[]; teamMembers: TeamMember[] }> {
        try {
            const [servicesRes, teamRes] = await Promise.all([
                api.get(`/api/services?filters[title][$containsi]=${query}`),
                api.get(`/api/team-members?filters[name][$containsi]=${query}`),
            ]);
            return {
                services: servicesRes.data.data || [],
                teamMembers: teamRes.data.data || [],
            };
        } catch (error) {
            console.error('Error searching:', error);
            return { services: [], teamMembers: [] };
        }
    },

    // Newsletter Subscription
    async subscribe(data: SubscriberData): Promise<{ success: boolean; message: string }> {
        try {
            await api.post('/api/subscribers', { data });
            return { success: true, message: 'Successfully subscribed!' };
        } catch (error: any) {
            if (error.response?.status === 400) {
                return { success: false, message: 'This email is already subscribed.' };
            }
            return { success: false, message: 'Subscription failed. Please try again.' };
        }
    },
};

export default api;
