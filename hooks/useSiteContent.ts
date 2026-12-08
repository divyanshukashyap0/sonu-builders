import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { normalizeBrandText } from './useCompanyData';

export function useSiteContent<T>(sectionId: string, defaultContent: T) {
    const [content, setContent] = useState<T>(defaultContent);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!sectionId || !db) return;

        const unsubscribe = onSnapshot(doc(db, 'site_content', sectionId), (docSnap) => {
            if (docSnap.exists()) {
                const raw = docSnap.data() as Record<string, any>;
                const cleaned: Record<string, any> = {};
                for (const [k, v] of Object.entries(raw)) {
                    cleaned[k] = typeof v === 'string' && !/^https?:\/\//.test(v) ? normalizeBrandText(v, v) : v;
                }
                setContent({ ...defaultContent, ...cleaned } as T);
            }
            setLoading(false);
        }, (error) => {
            console.error(`Error fetching content for ${sectionId}:`, error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [sectionId]);

    return { content, loading };
}
