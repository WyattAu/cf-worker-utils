export interface RateLimiterOptions {
    /** Maximum number of requests allowed within the window. */
    limit: number;
    /** Time window in milliseconds. */
    windowMs: number;
}
interface Bucket {
    count: number;
    resetAt: number;
}
export interface RateLimiterBackend {
    get(key: string): Promise<Bucket | undefined>;
    set(key: string, bucket: Bucket): Promise<void>;
    increment(key: string, windowMs: number): Promise<Bucket>;
}
export declare class InMemoryBackend implements RateLimiterBackend {
    private store;
    get(key: string): Promise<Bucket | undefined>;
    set(key: string, bucket: Bucket): Promise<void>;
    increment(key: string, windowMs: number): Promise<Bucket>;
}
export interface KVBackendOptions {
    kv: KVNamespace;
    prefix?: string;
}
export declare class KVBackend implements RateLimiterBackend {
    private kv;
    private prefix;
    constructor(options: KVBackendOptions);
    get(key: string): Promise<Bucket | undefined>;
    set(key: string, bucket: Bucket): Promise<void>;
    increment(key: string, windowMs: number): Promise<Bucket>;
}
export declare class RateLimiter {
    private backend;
    private options;
    constructor(options: RateLimiterOptions, backend?: RateLimiterBackend);
    check(key: string): Promise<{
        allowed: boolean;
        remaining: number;
        resetAt: number;
    }>;
}
export {};
//# sourceMappingURL=rate-limiter.d.ts.map