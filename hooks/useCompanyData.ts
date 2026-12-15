import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { COMPANY_NAME, COMPANY_PHONE, COMPANY_EMAIL, COMPANY_ADDRESS, CONTACT_INFO } from '../constants';

/**
 * Ensures legacy Firestore brand strings (e.g., "Sonu Enterprises" or "Sonu Builders")
 * display cleanly as "Styled Spaces" without modifying or deleting database records.
 */
export const normalizeBrandText = (value?: string, fallback: string = COMPANY_NAME): string => {
    if (!value || typeof value !== 'string') return fallback;
    const trimmed = value.trim();
    if (!trimmed) return fallback;
    if (/sonu/i.test(trimmed)) {
        return trimmed
            .replace(/https?:\/\/(www\.)?sonu-builders\.in/gi, 'https://styledspaces.in')
            .replace(/sonu-builders\.in/gi, 'styledspaces.in')
            .replace(/Sonu\s+Enterprises\s*(and|&)\s*Building\s*Developers/gi, 'Styled Spaces')
            .replace(/Sonu\s+Enterprises\s*[–-]?\s*Interior\s+Construction\s*&?\s*Design/gi, 'Styled Spaces')
            .replace(/Sonu\s+Enterprises/gi, 'Styled Spaces')
            .replace(/Sonu\s+Builders/gi, 'Styled Spaces')
            .replace(/Sonu\s+Interiors/gi, 'Styled Spaces')
            .replace(/\bSonu\b/gi, 'Styled Spaces');
    }
    return trimmed;
};

export const useCompanyData = () => {
    const [data, setData] = useState({
        name: COMPANY_NAME,
        phone: COMPANY_PHONE,
        email: COMPANY_EMAIL,
        address: COMPANY_ADDRESS,
        footerDescription: 'Styled Spaces is a premier interior design, architecture, home renovation, and turnkey interior solutions studio transforming spaces across Mumbai MMR.',
        projectsMaintenance: false,
        watermarkLogo: ''
    });
    const [social, setSocial] = useState({
        facebook: '',
        twitter: '',
        instagram: '',
        linkedin: '',
        whatsapp: ''
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!db) return;

        const unsubGeneral = onSnapshot(doc(db, 'settings', 'general'), (docSnap) => {
            if (docSnap.exists()) {
                const fetchedData = docSnap.data() as Record<string, any>;
                setData(prev => ({
                    ...prev,
                    ...fetchedData,
                    name: normalizeBrandText(fetchedData.name, COMPANY_NAME),
                    email: /sonu15enterprises@gmail\.com/i.test(fetchedData.email || '') ? COMPANY_EMAIL : (fetchedData.email || COMPANY_EMAIL),
                    footerDescription: normalizeBrandText(fetchedData.footerDescription, prev.footerDescription),
                    watermarkLogo: /sonu|builders/i.test(fetchedData.watermarkLogo || '') ? '' : fetchedData.watermarkLogo,
                }));
            }
            setLoading(false);
        });

        const unsubSocial = onSnapshot(doc(db, 'settings', 'social'), (docSnap) => {
            if (docSnap.exists()) {
                const fetchedSocial = docSnap.data() as Record<string, string>;
                const sanitized: Record<string, string> = {};
                for (const [k, v] of Object.entries(fetchedSocial)) {
                    if (typeof v === 'string' && /sonu/i.test(v)) {
                        sanitized[k] = k === 'instagram' ? 'https://instagram.com/styledspaces.in' : '';
                    } else {
                        sanitized[k] = v;
                    }
                }
                setSocial(prev => ({ ...prev, ...sanitized }));
            }
        });

        return () => {
            unsubGeneral();
            unsubSocial();
        };
    }, []);

    return {
        ...data,
        contactInfo: {
            ...CONTACT_INFO,
            phone: data.phone,
            email: data.email,
            address: data.address
        },
        socialLinks: social,
        loading
    };
};
