import { docs } from 'fumadocs-mdx:collections/server';
import { loader } from 'fumadocs-core/source';
import { openapi } from '@/lib/openapi';

export const source = loader(
    {
        source: docs.toFumadocsSource(),
        baseUrl: '/',
        plugins: [openapi.loaderPlugin()],
    },
);
