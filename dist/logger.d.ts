export type LogLevel = "debug" | "info" | "warn" | "error";
export interface LogEntry {
    level: LogLevel;
    message: string;
    timestamp: string;
    meta?: Record<string, unknown>;
}
export interface LoggerOptions {
    /** Minimum level to emit. Defaults to "info". */
    level?: LogLevel;
}
export declare class Logger {
    private minLevel;
    constructor(options?: LoggerOptions);
    log(level: LogLevel, message: string, meta?: Record<string, unknown>): void;
    debug(message: string, meta?: Record<string, unknown>): void;
    info(message: string, meta?: Record<string, unknown>): void;
    warn(message: string, meta?: Record<string, unknown>): void;
    error(message: string, meta?: Record<string, unknown>): void;
}
//# sourceMappingURL=logger.d.ts.map