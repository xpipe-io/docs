import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/page';
import { MarkdownCopyButton, ViewOptionsPopover } from 'fumadocs-ui/layouts/docs/page';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Callout } from 'fumadocs-ui/components/callout';
import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import type { Metadata } from 'next';
import type { MDXComponents } from 'mdx/types';
import { source } from '@/lib/source';
import { branch } from '@/lib/branch';
import { createMetadata } from '@/lib/metadata';
import { getStructuredData, serializeJsonLd } from '@/lib/structured-data';

export type Page = ReturnType<typeof source.getPages>[number];

/**
 * Generated API reference pages, rendered by app/api/[...slug] instead of app/[[...slug]]. Next.js bundles every client
 * component a route imports into the JavaScript of all its pages, so only that route imports the OpenAPI renderer
 */
export function isApiPage(page: Page): boolean {
    return !!page.data._openapi;
}

/**
 * Renders a doc page. Both page routes use this, the API route adds its OpenAPIPage component
 */
export function DocPage({ page, components }: { page: Page; components?: MDXComponents }) {
    const MDX = page.data.body;
    // The MDX content renders synchronously top to bottom, so this numbers the images in document order
    let imageIndex = 0;
    // Markdown version served by app/llms.mdx, the root page is at /index.md
    const markdownUrl = page.url === '/' ? '/index.md' : `${page.url}.md`;
    // GitHub links point to the branch the docs are built from, e.g. ptb for the PTB docs
    const githubPath = `content/${page.path}`;
    const githubUrl = `https://github.com/xpipe-io/docs/blob/${branch}/${encodeURI(githubPath)}`;

    return (
        <DocsPage
            toc={page.data.toc}
            full={page.data.full}
            tableOfContent={{
                style: 'clerk',
                single: false,
            }}
            editOnGithub={{
                owner: 'xpipe-io',
                repo: 'docs',
                sha: branch,
                path: githubPath,
            }}
        >
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(getStructuredData(page)) }}
            />
            <DocsTitle>{page.data.title}</DocsTitle>
            <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
            <div className="flex flex-row flex-wrap gap-2 items-center border-b pb-6">
                <MarkdownCopyButton markdownUrl={markdownUrl} />
                <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
            </div>
            <DocsBody>
                <MDX
                    components={{
                        ...defaultMdxComponents,
                        // The first screenshots are loaded eagerly, as they are usually visible right away, with the first one at a
                        // high priority as it is often the largest element. The rest are loaded lazily, browsers start fetching
                        // those well before they scroll into view and the blur placeholders cover the remaining delay
                        img: (props) => {
                            const index = imageIndex++;
                            return (
                                <ImageZoom
                                    {...(props as any)}
                                    loading={index < 3 ? 'eager' : 'lazy'}
                                    fetchPriority={index === 0 ? 'high' : undefined}
                                />
                            );
                        },
                        Callout,
                        Step,
                        Steps,
                        ...components,
                    }}
                />
            </DocsBody>
        </DocsPage>
    );
}

export function getDocPageMetadata(page: Page): Metadata {
    return createMetadata({
        title: page.data.title,
        description: page.data.description,
        alternates: {
            canonical: page.url,
        },
        openGraph: {
            url: page.url,
        },
    });
}
