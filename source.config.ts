import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';

// You can customise Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs = defineDocs({
    dir: 'content',
    docs: {
        schema: pageSchema,
        // The date of the last commit that changed a page, used in the sitemap. Requires the full git history,
        // which is why VERCEL_DEEP_CLONE has to be set to true on Vercel, as it only does a shallow clone by default
        lastModified: true,
        postprocess: {
            includeProcessedMarkdown: true,
        },
    },
    meta: {
        schema: metaSchema,
    },
});

export default defineConfig({
    mdxOptions: {
        // Show a blurred preview of images while they load instead of letting them pop in
        remarkImageOptions: {
            placeholder: 'blur',
        },
    },
});
