import { source } from '@/lib/source';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { DocPage, getDocPageMetadata, isApiPage } from '@/lib/doc-page';

/**
 * All doc pages except the generated API reference pages, which app/api/[...slug] renders
 */
export default async function Page(props: PageProps<'/[[...slug]]'>) {
    const params = await props.params;
    const page = source.getPage(params.slug);
    if (!page || isApiPage(page)) notFound();

    return <DocPage page={page} />;
}

// Every doc page is known at build time. Unknown paths then get the prerendered not-found page,
// instead of a dynamic render that calls notFound() and only produces an empty error shell as HTML
export const dynamicParams = false;

export async function generateStaticParams() {
    return source
        .getPages()
        .filter((page) => !isApiPage(page))
        .map((page) => ({ slug: page.slugs }));
}

export async function generateMetadata(props: PageProps<'/[[...slug]]'>): Promise<Metadata> {
    const params = await props.params;
    const page = source.getPage(params.slug);
    if (!page) notFound();

    return getDocPageMetadata(page);
}
