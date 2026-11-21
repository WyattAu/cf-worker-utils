export class CircuitBreaker {
    state = "closed";
    failureCount = 0;
    lastFailureTime = 0;
    options;
    constructor(options) {
        this.options = options;
    }
    getState() {
        if (this.state === "open") {
            if (Date.now() - this.lastFailureTime >= this.options.resetTimeout) {
                this.state = "half-open";
            }
        }
        return this.state;
    }
    async execute(fn) {
        const current = this.getState();
        if (current === "open") {
            throw new CircuitOpenError(this.state);
        }
        try {
            const result = await fn();
            this.onSuccess();
            return result;
        }
        catch (error) {
            this.onFailure();
            throw error;
        }
    }
    onSuccess() {
        this.failureCount = 0;
        this.state = "closed";
    }
    onFailure() {
        this.failureCount++;
        this.lastFailureTime = Date.now();
        if (this.failureCount >= this.options.failureThreshold) {
            this.state = "open";
        }
    }
    reset() {
        this.state = "closed";
        this.failureCount = 0;
        this.lastFailureTime = 0;
    }
}
export class CircuitOpenError extends Error {
    state;
    constructor(state) {
        super(`Circuit breaker is ${state}`);
        this.name = "CircuitOpenError";
        this.state = state;
    }
}
//# sourceMappingURL=circuit-breaker.js.map