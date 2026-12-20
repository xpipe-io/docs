import type { MetadataRoute } from 'next';
import { baseUrl } from '@/lib/metadata';
import { isPtb } from '@/lib/branch';

export default function robots(): MetadataRoute.Robots {
    // The PTB docs stay crawlable, as crawlers have to see the noindex header set in next.config.mjs to drop the pages
    if (isPtb) {
        return {
            rules: { userAgent: '*', allow: '/' },
        };
    }

    return {
        rules: { userAgent: '*', allow: '/', disallow: '/api/' },
        sitemap: new URL('/sitemap.xml', baseUrl).href,
    };
}
