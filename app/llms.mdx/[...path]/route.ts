import { docsLlms } from '@/lib/llms';

export const revalidate = false;
// Other paths are 404s, never cached responses
export const dynamicParams = false;

/**
 * Serves <page>.md, the requests are rewritten to here in next.config.mjs
 */
export async function GET(_req: Request, { params }: RouteContext<'/llms.mdx/[...path]'>) {
    const { path } = await params;
    return (await docsLlms.serve(`/${path.join('/')}`)) ?? new Response(null, { status: 404 });
}

export async function generateStaticParams() {
    const params: { path: string[] }[] = [];
    for (const file of await docsLlms.files()) {
        // /llms.txt and /llms-full.txt have their own routes
        if (!/^\/llms(-full)?\.txt$/.test(file)) {
            params.push({ path: decodeURI(file).slice(1).split('/') });
        }
    }
    return params;
}
