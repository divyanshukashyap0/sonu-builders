import { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { normalizeBrandText } from './useCompanyData';

export interface AboutContent {
    headerTitle: string;
    headerSubtitle: string;
    mainTitle: string;
    paragraphs: string[];
    images: string[];
    headerImage: string;
    founderName: string;
    founderTitle: string;
    founderBio: string;
    founderImage: string;
    mission: { title: string; content: string; icon: string };
    vision: { title: string; content: string; icon: string };
    values: { title: string; content: string; icon: string };
}

const defaultAbout: AboutContent = {
    headerTitle: 'About Us',
    headerSubtitle: 'Transforming houses into beautiful homes with thoughtful design and exceptional craftsmanship.',
    mainTitle: 'Creating Dream Interiors Since 2008',
    paragraphs: [
        'Styled Spaces is a trusted studio in the interior architecture and design industry, specializing in residential and commercial interior solutions that blend functionality with refined aesthetics.',
        'With a passion for creating serene living environments, we offer complete home interior packages, modular kitchens, bedroom designs, complete renovations, and turnkey interior solutions.',
        'From contemporary minimalist apartments to timeless luxury residences, we bring your vision to life with curated materials, expert craftsmanship, and meticulous attention to detail.'
    ],
    images: [
        'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400',
        'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400'
    ],
    headerImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80',
    founderName: 'Styled Spaces',
    founderTitle: 'Interior Architecture & Turnkey Studio',
    founderBio: 'With over 15 years of experience in interior architecture, renovation, and turnkey execution in Mumbai MMR, Styled Spaces delivers bespoke homes and commercial interiors grounded in craft and client trust.',
    founderImage: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80',
    mission: {
        title: 'Our Mission',
        content: 'To deliver exceptional interior design solutions that exceed client expectations while creating spaces that inspire, comfort, and reflect individual personalities.',
        icon: 'Target'
    },
    vision: {
        title: 'Our Vision',
        content: 'To be the leading interior design company in the region, recognized for transforming ordinary spaces into extraordinary homes with innovative designs, sustainable practices, and unmatched customer satisfaction.',
        icon: 'Eye'
    },
    values: {
        title: 'Core Values',
        content: 'Quality Craftsmanship, Customer Satisfaction, Creative Innovation, and Timely Delivery. We believe in ethical business practices and creating designs that stand the test of time.',
        icon: 'Award'
    }
};

export function useAboutPage() {
    const [content, setContent] = useState<AboutContent>(defaultAbout);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onSnapshot(doc(db, 'site_content', 'about'), (docSnap) => {
            if (docSnap.exists()) {
                const raw = docSnap.data() as Partial<AboutContent>;
                setContent({
                    ...defaultAbout,
                    ...raw,
                    founderName: normalizeBrandText(raw.founderName, defaultAbout.founderName),
                    founderBio: normalizeBrandText(raw.founderBio, defaultAbout.founderBio),
                    paragraphs: Array.isArray(raw.paragraphs)
                        ? raw.paragraphs.map(p => normalizeBrandText(p, p))
                        : defaultAbout.paragraphs,
                });
            }
            setLoading(false);
        }, (error) => {
            console.error("Error fetching about content:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const updateAbout = async (newContent: AboutContent) => {
        try {
            await setDoc(doc(db, 'site_content', 'about'), newContent);
        } catch (error) {
            console.error("Error updating about content:", error);
            throw error;
        }
    };

    return { content, loading, updateAbout };
}
