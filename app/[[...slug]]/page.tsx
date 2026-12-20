import {openapi} from '@/lib/openapi';
import {source} from '@/lib/source';
import {
  DocsPage,
  DocsBody,
  DocsDescription,
  DocsTitle,
} from 'fumadocs-ui/page';
import { MarkdownCopyButton, ViewOptionsPopover } from 'fumadocs-ui/layouts/docs/page';
import { notFound } from 'next/navigation';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Callout } from 'fumadocs-ui/components/callout';
import type {Metadata} from "next";
import {ImageZoom} from "fumadocs-ui/components/image-zoom";
import {Step, Steps} from "fumadocs-ui/components/steps";
import type {ComponentProps} from "react";
import { branch } from '@/lib/branch';
import { createMetadata } from '@/lib/metadata';

export default async function Page(props: PageProps<'/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const { OpenAPIPage } = await import('@/components/api-page');
  // Loads the documents referenced by generated API pages, so they don't have to be fetched on the client
  const { preloaded } = await openapi.preloadOpenAPIPage(page);

  const MDX = page.data.body;
  // Markdown version served by app/llms.mdx, the root page is at /index.md
  const markdownUrl = page.url === '/' ? '/index.md' : `${page.url}.md`;
  // GitHub links point to the branch the docs are built from, e.g. ptb for the PTB docs
  const githubPath = `content/${page.path}`;
  const githubUrl = `https://github.com/xpipe-io/docs/blob/${branch}/${encodeURI(githubPath)}`;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}
              tableOfContent={{
                style: 'clerk',
                single: false,
              }} editOnGithub={{
      owner: 'xpipe-io',
      repo: 'docs',
      sha: branch,
      path: githubPath,
    }}>
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">{page.data.description}</DocsDescription>
      <div className="flex flex-row flex-wrap gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover markdownUrl={markdownUrl} githubUrl={githubUrl} />
      </div>
      <DocsBody>
        <MDX components={{
            ...defaultMdxComponents,
            // Load eagerly instead of next/image's default lazy loading, so screenshots don't pop in while scrolling
            img: (props) => <ImageZoom {...(props as any)} loading="eager" />,
            Callout,
            Step,
            Steps,
            OpenAPIPage: (props: ComponentProps<typeof OpenAPIPage>) => <OpenAPIPage {...props} preloaded={preloaded} />,
        }} />
      </DocsBody>
    </DocsPage>
  );
}

// Every doc page is known at build time. Unknown paths then get the prerendered not-found page,
// instead of a dynamic render that calls notFound() and only produces an empty error shell as HTML
export const dynamicParams = false;

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/[[...slug]]'>): Promise<Metadata> {
    const params = await props.params;
    const page = source.getPage(params.slug);
    if (!page) notFound();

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
