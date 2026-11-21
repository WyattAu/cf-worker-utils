export interface SecurityHeaderOptions {
    /** Custom Content-Security-Policy directive. */
    csp?: string;
    /** Whether to set X-Content-Type-Options. Defaults to true. */
    contentTypeOptions?: boolean;
    /** Custom X-Frame-Options value. Defaults to DENY. */
    frameOptions?: string;
    /** Custom Referrer-Policy value. Defaults to strict-origin-when-cross-origin. */
    referrerPolicy?: string;
}
export declare function securityHeaders(options?: SecurityHeaderOptions): Record<string, string>;
export declare function mergeWithSecurityHeaders(existing: HeadersInit, options?: SecurityHeaderOptions): Headers;
//# sourceMappingURL=security-headers.d.ts.map