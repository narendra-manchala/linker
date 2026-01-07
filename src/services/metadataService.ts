export type LinkMetadata = {
    title: string;
    description: string;
    image: string;
};

export const metadataService = {
    async extractMetadata(url: string): Promise<LinkMetadata> {
        try {
            const response = await fetch(url);
            const html = await response.text();

            const titleMatch = html.match(/<title>(.*?)<\/title>/i);
            const ogTitleMatch = html.match(/<meta property="og:title" content="(.*?)"/i);
            const ogDescriptionMatch = html.match(/<meta property="og:description" content="(.*?)"/i);
            const ogImageMatch = html.match(/<meta property="og:image" content="(.*?)"/i);
            const descriptionMatch = html.match(/<meta name="description" content="(.*?)"/i);

            return {
                title: ogTitleMatch?.[1] || titleMatch?.[1] || url,
                description: ogDescriptionMatch?.[1] || descriptionMatch?.[1] || '',
                image: ogImageMatch?.[1] || '',
            };
        } catch (error) {
            console.error('Metadata extraction failed', error);
            return {
                title: url,
                description: '',
                image: '',
            };
        }
    },
};
