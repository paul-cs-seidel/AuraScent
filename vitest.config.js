import { defineWorkersConfig } from '@cloudflare/vitest-pool-workers/config';

export default defineWorkersConfig({
    test: {
        poolOptions: {
            workers: {
                wrangler: { configPath: './wrangler.toml' },
                miniflare: {
                    bindings: { SESSION_SECRET: 'test-secret-32-chars-minimum!!!!!!' }
                }
            }
        }
    }
});
