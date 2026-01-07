import { create } from 'zustand';
import { dbService, Link } from '../services/dbService';
import { metadataService } from '../services/metadataService';

interface LinkState {
    links: Link[];
    isLoading: boolean;
    error: string | null;
    fetchLinks: () => Promise<void>;
    addLink: (url: string, tags: string[]) => Promise<void>;
    deleteLink: (id: number) => Promise<void>;
    updateLink: (id: number, updates: Partial<Link>) => Promise<void>;
}

export const useLinkStore = create<LinkState>((set, get) => ({
    links: [],
    isLoading: false,
    error: null,

    fetchLinks: async () => {
        set({ isLoading: true });
        try {
            const links = await dbService.getLinks();
            set({ links, isLoading: false });
        } catch (error) {
            set({ error: 'Failed to fetch links', isLoading: false });
        }
    },

    addLink: async (url: string, tags: string[]) => {
        set({ isLoading: true });
        try {
            const metadata = await metadataService.extractMetadata(url);
            const newLink: Omit<Link, 'id' | 'date_added'> = {
                url,
                title: metadata.title,
                description: metadata.description,
                image_url: metadata.image,
                tags: JSON.stringify(tags),
            };
            await dbService.addLink(newLink);
            await get().fetchLinks();
        } catch (error) {
            set({ error: 'Failed to add link', isLoading: false });
        }
    },

    deleteLink: async (id: number) => {
        try {
            await dbService.deleteLink(id);
            await get().fetchLinks();
        } catch (error) {
            set({ error: 'Failed to delete link' });
        }
    },

    updateLink: async (id: number, updates: Partial<Link>) => {
        try {
            await dbService.updateLink(id, updates);
            await get().fetchLinks();
        } catch (error) {
            set({ error: 'Failed to update link' });
        }
    },
}));
