import { docs } from 'fumadocs-mdx:collections/server';
import { loader } from 'fumadocs-core/source';
import { openapi } from '@/lib/openapi';
import { isPtb } from '@/lib/branch';

export const source = loader(
    {
        source: docs.toFumadocsSource(),
        baseUrl: '/',
        plugins: [
            openapi.loaderPlugin(),
            {
                name: 'xpipe:branch-title',
                // Overrides the title of the root meta.json, which can't depend on the branch itself.
                // Changing the loaded data instead of the page tree also covers readers like llms.txt
                transformStorage({ storage }) {
                    const root = storage.read('meta.json');
                    if (root?.format === 'meta') {
                        storage.write('meta.json', { ...root, data: { ...root.data, title: isPtb ? 'XPipe PTB' : 'XPipe' } });
                    }
                },
            },
        ],
    },
);
