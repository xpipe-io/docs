import { source } from '@/lib/source';
import { openapi } from '@/lib/openapi';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import type { ComponentProps } from 'react';
import { OpenAPIPage } from '@/components/api-page';
import { DocPage, getDocPageMetadata, isApiPage } from '@/lib/doc-page';

/**
 * The generated API reference pages in content/api. They have their own route so that only these pages load the
 * JavaScript of the OpenAPI renderer and its syntax highlighter. The /api index page is a normal page of app/[[...slug]]
 */
export default async function Page(props: PageProps<'/api/[...slug]'>) {
    const params = await props.params;
    const page = source.getPage(['api', ...params.slug]);
    if (!page || !isApiPage(page)) notFound();

    // Loads the documents referenced by generated API pages, so they don't have to be fetched on the client
    const { preloaded } = await openapi.preloadOpenAPIPage(page);

    return (
        <DocPage
            page={page}
            components={{
                OpenAPIPage: (props: ComponentProps<typeof OpenAPIPage>) => <OpenAPIPage {...props} preloaded={preloaded} />,
            }}
        />
    );
}

export const dynamicParams = false;

export async function generateStaticParams() {
    return source
        .getPages()
        .filter(isApiPage)
        .map((page) => {
            // This route only covers /api/..., an API page elsewhere would otherwise be silently missing from the build
            if (page.slugs[0] !== 'api') {
                throw new Error(`Generated API page ${page.path} must be in content/api`);
            }
            return { slug: page.slugs.slice(1) };
        });
}

export async function generateMetadata(props: PageProps<'/api/[...slug]'>): Promise<Metadata> {
    const params = await props.params;
    const page = source.getPage(['api', ...params.slug]);
    if (!page) notFound();

    return getDocPageMetadata(page);
}
