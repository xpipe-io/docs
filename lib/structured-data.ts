import { getBreadcrumbItems } from 'fumadocs-core/breadcrumb';
import { source } from '@/lib/source';
import { baseUrl } from '@/lib/metadata';
import { isPtb } from '@/lib/branch';

type Page = ReturnType<typeof source.getPages>[number];

const siteName = isPtb ? 'XPipe PTB' : 'XPipe';

function absolute(url: string): string {
    return new URL(url, baseUrl).href;
}

/**
 * Schema.org data for a doc page, rendered as JSON-LD. Search engines use the breadcrumbs to show the page's
 * location in the results instead of its bare URL
 */
export function getStructuredData(page: Page) {
    // Only folders with their own page have a URL, the sidebar sections like Guide don't, and the breadcrumb
    // items of a search result have to be links. The names of some generated nodes are React elements, not text
    const folders = getBreadcrumbItems(page.url, source.getPageTree()).filter(
        (item): item is { name: string; url: string } =>
            typeof item.name === 'string' && !!item.url && item.url !== '/' && item.url !== page.url,
    );

    const article = {
        '@type': 'TechArticle',
        headline: page.data.title,
        description: page.data.description,
        url: absolute(page.url),
        image: absolute('/images/social.png'),
        inLanguage: 'en',
        isPartOf: {
            '@type': 'WebSite',
            name: siteName,
            url: absolute('/'),
        },
        publisher: {
            '@type': 'Organization',
            name: 'XPipe',
            url: 'https://xpipe.io',
        },
    };

    // The root page is the start of the trail itself
    const trail = page.url === '/' ? [] : [{ name: siteName, url: '/' }, ...folders, { name: page.data.title, url: page.url }];
    const breadcrumbs = {
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: absolute(item.url),
        })),
    };

    return {
        '@context': 'https://schema.org',
        '@graph': trail.length > 0 ? [article, breadcrumbs] : [article],
    };
}

/**
 * Serializes JSON-LD for a script tag. Escaping < keeps content like a </script> in a description from ending the tag early
 */
export function serializeJsonLd(data: unknown): string {
    return JSON.stringify(data).replace(/</g, '\\u003c');
}
