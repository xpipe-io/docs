import { NextRequest, NextResponse } from 'next/server';
import { isMarkdownPreferred } from 'fumadocs-core/negotiation';

/**
 * Serves the Markdown version of a page when a client like an AI agent prefers it via the Accept header
 */
export default function proxy(request: NextRequest) {
    if (!isMarkdownPreferred(request)) {
        return NextResponse.next();
    }

    const { pathname } = request.nextUrl;
    const markdownPath = pathname === '/' ? '/index.md' : `${pathname.replace(/\/$/, '')}.md`;
    // The .md path is rewritten to app/llms.mdx in next.config.mjs
    return NextResponse.rewrite(new URL(markdownPath, request.nextUrl), {
        // This URL has two representations, selected by Accept
        headers: { Vary: 'Accept' },
    });
}

export const config = {
    // Only doc pages, not API routes, Next.js internals, or files with an extension
    matcher: ['/((?!api/|_next/|llms\\.mdx/|.*\\.[^/]+$).*)'],
};
