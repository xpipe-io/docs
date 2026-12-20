import type { MetadataRoute } from 'next';
import { source } from '@/lib/source';
import { baseUrl } from '@/lib/metadata';

export const revalidate = false;

export default function sitemap(): MetadataRoute.Sitemap {
    return source.getPages().map((page) => ({
        url: new URL(page.url, baseUrl).href,
        // Lets crawlers recrawl only changed pages, set from git in source.config.ts
        lastModified: page.data.lastModified,
    }));
}
