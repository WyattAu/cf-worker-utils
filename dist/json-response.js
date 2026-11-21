import { mergeWithSecurityHeaders } from "./security-headers.js";
export function jsonResponse(body, options) {
    const status = options?.status ?? 200;
    const headers = mergeWithSecurityHeaders(options?.headers ?? {}, {
        csp: "default-src 'self'",
    });
    headers.set("Content-Type", "application/json; charset=utf-8");
    return new Response(JSON.stringify(body), {
        status,
        headers,
    });
}
export function jsonErrorResponse(message, status, meta) {
    return jsonResponse({ error: message, ...meta }, { status });
}
//# sourceMappingURL=json-response.js.map