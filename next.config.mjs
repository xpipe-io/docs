import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
    reactStrictMode: true,
    async rewrites() {
        // Markdown versions of pages for AI agents, served by app/llms.mdx
        return [
            {
                // Paths already rewritten to llms.mdx must not match again, as the docs are at the root
                source: '/:path((?!llms\\.mdx/).*)\\.md',
                destination: '/llms.mdx/:path.md',
            },
        ];
    },
};

export default withMDX(config);
