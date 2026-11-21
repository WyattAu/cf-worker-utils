export type CircuitState = "closed" | "open" | "half-open";
export interface CircuitBreakerOptions {
    /** Number of consecutive failures before opening the circuit. */
    failureThreshold: number;
    /** Time in milliseconds before a half-open retry is attempted. */
    resetTimeout: number;
}
export declare class CircuitBreaker {
    private state;
    private failureCount;
    private lastFailureTime;
    private options;
    constructor(options: CircuitBreakerOptions);
    getState(): CircuitState;
    execute<T>(fn: () => Promise<T>): Promise<T>;
    private onSuccess;
    private onFailure;
    reset(): void;
}
export declare class CircuitOpenError extends Error {
    state: CircuitState;
    constructor(state: CircuitState);
}
//# sourceMappingURL=circuit-breaker.d.ts.map