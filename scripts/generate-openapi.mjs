import { generateFiles } from 'fumadocs-openapi';
import { createOpenAPI } from 'fumadocs-openapi/server';

// Must use the same input as lib/openapi.ts, the generated pages reference the document by this path
export const openapi = createOpenAPI({
    input: ['./public/openapi.yaml'],
});

void generateFiles({
    input: openapi,
    output: './content/api',
    // Name files after the kebab-cased operationId, e.g. storeAdd -> store-add.mdx
    name(output) {
        if (output.type !== 'operation') {
            return output.item.name;
        }

        const operation = this.document.paths[output.item.path][output.item.method];
        return operation.operationId.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
    },
});
