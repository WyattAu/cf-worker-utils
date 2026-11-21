export class SWRCache {
    store = new Map();
    options;
    constructor(options) {
        this.options = {
            ttl: options.ttl,
            staleWhileRevalidate: options.staleWhileRevalidate ?? options.ttl,
        };
    }
    get(key) {
        const entry = this.store.get(key);
        if (!entry)
            return undefined;
        const now = Date.now();
        if (now > entry.expiresAt) {
            this.store.delete(key);
            return undefined;
        }
        if (now > entry.staleAt) {
            return { value: entry.value, stale: true };
        }
        return { value: entry.value, stale: false };
    }
    set(key, value) {
        const now = Date.now();
        this.store.set(key, {
            value,
            staleAt: now + this.options.ttl,
            expiresAt: now + this.options.ttl + this.options.staleWhileRevalidate,
        });
    }
    has(key) {
        return this.get(key) !== undefined;
    }
    delete(key) {
        this.store.delete(key);
    }
    clear() {
        this.store.clear();
    }
    size() {
        return this.store.size;
    }
}
//# sourceMappingURL=cache.js.map