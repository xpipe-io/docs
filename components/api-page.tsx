'use client';

import { createOpenAPIPage } from 'fumadocs-openapi/ui';
import { createShikiHighlighter } from 'fumadocs-core/highlight/shiki';
import { defaultShikiFactory } from 'fumadocs-core/highlight/shiki/full';

export const OpenAPIPage = createOpenAPIPage({
    highlighter: createShikiHighlighter(() => defaultShikiFactory.getOrInit(), {
        themes: {
            dark: 'vesper',
            light: 'vitesse-light',
        },
    }),
});
