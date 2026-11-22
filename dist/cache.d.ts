export interface SWROptions {
    /** Time-to-live in milliseconds. */
    ttl: number;
    /** Time after TTL before entry is considered stale, in milliseconds. */
    staleWhileRevalidate?: number;
}
export declare class SWRCache<T = unknown> {
    private store;
    private options;
    constructor(options: SWROptions);
    get(key: string): {
        value: T;
        stale: boolean;
    } | undefined;
    set(key: string, value: T): void;
    has(key: string): boolean;
    delete(key: string): void;
    clear(): void;
    size(): number;
}
//# sourceMappingURL=cache.d.ts.map