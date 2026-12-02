import { openapi } from '@/lib/openapi';

// The playground sends every request to the proxy as POST
export const { POST } = openapi.createProxy({
    allowedOrigins: ['http://localhost:21721', 'http://localhost:21722'],
});