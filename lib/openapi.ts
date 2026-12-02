import {createOpenAPI} from "fumadocs-openapi/server";

export const openapi = createOpenAPI({
    // Must match the input of scripts/generate-openapi.mjs, the generated pages reference the document by this path
    input: ["./public/openapi.yaml"],
    // This is apparently broken?
    // proxyUrl: "/api/proxy"
});
