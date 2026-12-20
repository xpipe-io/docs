import type { Metadata } from 'next';
import { isPtb } from '@/lib/branch';

/**
 * Site-wide Open Graph and Twitter defaults. Next.js replaces nested fields like openGraph as a whole per segment
 * instead of merging them, so every segment that sets openGraph or twitter has to go through this.
 * Titles and descriptions are intentionally left out, Next.js fills them in from the page's own title and description
 */
export function createMetadata(override: Metadata): Metadata {
    return {
        ...override,
        openGraph: {
            siteName: isPtb ? 'XPipe PTB' : 'XPipe',
            images: '/images/social.png',
            ...override.openGraph,
        },
        twitter: {
            card: 'summary_large_image',
            images: '/images/social.png',
            ...override.twitter,
        },
    };
}

/**
 * The public domain, used to resolve canonical, Open Graph, and image URLs. VERCEL_URL can't be used for this,
 * as it is the unique URL of every single deployment, e.g. docs-q0a6mxnr5-xpipe.vercel.app
 */
export const baseUrl =
    process.env.NODE_ENV === 'development'
        ? new URL('http://localhost:3000')
        : new URL(isPtb ? 'https://docs-ptb.xpipe.io' : 'https://docs.xpipe.io');
