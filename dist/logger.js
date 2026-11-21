const LEVEL_ORDER = {
    debug: 0,
    info: 1,
    warn: 2,
    error: 3,
};
export class Logger {
    minLevel;
    constructor(options) {
        this.minLevel = LEVEL_ORDER[options?.level ?? "info"];
    }
    log(level, message, meta) {
        if (LEVEL_ORDER[level] < this.minLevel)
            return;
        const entry = {
            level,
            message,
            timestamp: new Date().toISOString(),
            ...(meta !== undefined && { meta }),
        };
        const output = JSON.stringify(entry);
        if (level === "error") {
            console.error(output);
        }
        else if (level === "warn") {
            console.warn(output);
        }
        else {
            console.log(output);
        }
    }
    debug(message, meta) {
        this.log("debug", message, meta);
    }
    info(message, meta) {
        this.log("info", message, meta);
    }
    warn(message, meta) {
        this.log("warn", message, meta);
    }
    error(message, meta) {
        this.log("error", message, meta);
    }
}
//# sourceMappingURL=logger.js.map