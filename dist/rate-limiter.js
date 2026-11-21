export class InMemoryBackend {
    store = new Map();
    async get(key) {
        const bucket = this.store.get(key);
        if (bucket && Date.now() > bucket.resetAt) {
            this.store.delete(key);
            return undefined;
        }
        return bucket;
    }
    async set(key, bucket) {
        this.store.set(key, bucket);
    }
    async increment(key, windowMs) {
        const existing = await this.get(key);
        if (existing) {
            existing.count++;
            await this.set(key, existing);
            return existing;
        }
        const bucket = { count: 1, resetAt: Date.now() + windowMs };
        await this.set(key, bucket);
        return bucket;
    }
}
export class KVBackend {
    kv;
    prefix;
    constructor(options) {
        this.kv = options.kv;
        this.prefix = options.prefix ?? "rl:";
    }
    async get(key) {
        const data = await this.kv.get(this.prefix + key, "json");
        if (data && Date.now() > data.resetAt) {
            await this.kv.delete(this.prefix + key);
            return undefined;
        }
        return data ?? undefined;
    }
    async set(key, bucket) {
        const ttlSeconds = Math.ceil((bucket.resetAt - Date.now()) / 1000);
        await this.kv.put(this.prefix + key, JSON.stringify(bucket), {
            expirationTtl: Math.max(ttlSeconds, 1),
        });
    }
    async increment(key, windowMs) {
        const existing = await this.get(key);
        if (existing) {
            existing.count++;
            await this.set(key, existing);
            return existing;
        }
        const bucket = { count: 1, resetAt: Date.now() + windowMs };
        await this.set(key, bucket);
        return bucket;
    }
}
export class RateLimiter {
    backend;
    options;
    constructor(options, backend) {
        this.options = options;
        this.backend = backend ?? new InMemoryBackend();
    }
    async check(key) {
        const bucket = await this.backend.increment(key, this.options.windowMs);
        const allowed = bucket.count <= this.options.limit;
        const remaining = Math.max(0, this.options.limit - bucket.count);
        return { allowed, remaining, resetAt: bucket.resetAt };
    }
}
//# sourceMappingURL=rate-limiter.js.map