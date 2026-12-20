import { createMDX } from 'fumadocs-mdx/next';
import { execSync } from 'node:child_process';

const withMDX = createMDX();

/**
 * The git branch the docs are built from: Vercel provides it for deployments, local builds ask git
 */
function currentBranch() {
    if (process.env.VERCEL_GIT_COMMIT_REF) {
        return process.env.VERCEL_GIT_COMMIT_REF;
    }

    try {
        return execSync('git rev-parse --abbrev-ref HEAD', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    } catch {
        return '';
    }
}

const branch = currentBranch();

/** @type {import('next').NextConfig} */
const config = {
    reactStrictMode: true,
    // Don't let next dev generate an AGENTS.md with instructions for AI coding agents
    agentRules: false,
    env: {
        // Inlined at build time, e.g. to label the PTB docs
        DOCS_BRANCH: branch,
    },
    async headers() {
        const noindex = [{ key: 'X-Robots-Tag', value: 'noindex' }];

        // The PTB docs are mostly a duplicate of the release docs, so keep search engines from listing them.
        // A header also covers responses without HTML meta tags, like llms.txt and the .md pages
        if (branch === 'ptb') {
            return [{ source: '/:path*', headers: noindex }];
        }

        // The Markdown versions for AI agents would otherwise be indexed as duplicates of the HTML pages.
        // Agents can still fetch them, unlike with a robots.txt disallow. Pages served as Markdown via the Accept header
        // keep their HTML URL, which stays indexable
        return [
            { source: '/:path(.*)\\.md', headers: noindex },
            { source: '/llms.txt', headers: noindex },
            { source: '/llms-full.txt', headers: noindex },
        ];
    },
    async redirects() {
        // Old page locations that are still linked from released XPipe versions and older documents like the EULA
        return [
            { source: '/security', destination: '/reference/security', permanent: true },
            { source: '/privacy-policy', destination: '/legal/privacy-policy', permanent: true },
            { source: '/reporter-privacy-policy', destination: '/legal/reporter-privacy-policy', permanent: true },
            { source: '/end-user-license-agreement', destination: '/legal/end-user-license-agreement', permanent: true },
            { source: '/terms-of-service', destination: '/legal/terms-of-service', permanent: true },
        ];
    },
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
