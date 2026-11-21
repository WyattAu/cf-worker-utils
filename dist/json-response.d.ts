export interface JsonResponseOptions {
    status?: number;
    headers?: HeadersInit;
}
export declare function jsonResponse(body: unknown, options?: JsonResponseOptions): Response;
export declare function jsonErrorResponse(message: string, status: number, meta?: Record<string, unknown>): Response;
//# sourceMappingURL=json-response.d.ts.map