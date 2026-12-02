import { llms } from 'fumadocs-core/source';
import { source } from '@/lib/source';
import { openapi } from '@/lib/openapi';

type Page = ReturnType<typeof source.getPages>[number];

/**
 * Markdown versions of the docs for AI agents: /llms.txt, /llms-full.txt and <page>.md
 */
export const docsLlms = llms(source, {
    renderPage: async (page) => {
        const description = page.data.description ? `${page.data.description.trim()}\n\n` : '';
        const body = page.data._openapi ? await renderApiPage(page) : await page.data.getText('processed');
        return `# ${page.data.title} (${page.url})\n\n${description}${body}`;
    },
});

/**
 * Generated API pages only contain an <OpenAPIPage /> component, so render their operations from the OpenAPI document instead
 */
async function renderApiPage(page: Page): Promise<string> {
    const raw = await page.data.getText('raw');
    const documentId = raw.match(/<OpenAPIPage document="([^"]+)"/)?.[1];
    const operations = raw.match(/operations=\{(\[.*?\])\}/)?.[1];
    if (!documentId || !operations) {
        return '';
    }

    const { bundled } = await openapi.getSchema(documentId);
    const parts: string[] = [];
    for (const { path, method } of JSON.parse(operations) as { path: string; method: string }[]) {
        const operation = (bundled.paths?.[path] as Record<string, unknown> | undefined)?.[method];
        if (!operation) {
            continue;
        }

        const resolved = JSON.stringify(dereference(operation, bundled), null, 2);
        parts.push(`\`${method.toUpperCase()} ${path}\`\n\nOpenAPI operation:\n\n\`\`\`json\n${resolved}\n\`\`\``);
    }
    return parts.join('\n\n');
}

/**
 * Inlines local `$ref`s like `#/components/schemas/X`, so the operation can be read on its own
 */
function dereference(node: unknown, document: unknown, resolving = new Set<string>()): unknown {
    if (Array.isArray(node)) {
        return node.map((item) => dereference(item, document, resolving));
    }
    if (!node || typeof node !== 'object') {
        return node;
    }

    const ref = (node as { $ref?: unknown }).$ref;
    if (typeof ref === 'string' && ref.startsWith('#/')) {
        // Keep recursive references as they are
        if (resolving.has(ref)) {
            return node;
        }

        const target = ref
            .slice(2)
            .split('/')
            .reduce<unknown>((current, key) => (current as Record<string, unknown> | undefined)?.[key.replace(/~1/g, '/').replace(/~0/g, '~')], document);
        if (target === undefined) {
            return node;
        }

        resolving.add(ref);
        const resolved = dereference(target, document, resolving);
        resolving.delete(ref);
        return resolved;
    }

    return Object.fromEntries(Object.entries(node).map(([key, value]) => [key, dereference(value, document, resolving)]));
}
