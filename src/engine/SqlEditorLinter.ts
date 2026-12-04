/**
 * SqlEditorLinter - SQL lexer, formatter, and schema-aware autocomplete provider
 */
export interface SqlEditorLinterConfig {
  enabled: boolean;
  maxCapacity: number;
  strictMode: boolean;
  traceTelemetry: boolean;
}

export interface SqlEditorLinterMetrics {
  operations: number;
  cacheHits: number;
  cacheMisses: number;
  latencyMs: number;
  warnings: string[];
}

export class SqlEditorLinter {
  private config: SqlEditorLinterConfig;
  private metrics: SqlEditorLinterMetrics;
  private records: Map<string, unknown> = new Map();

  constructor(config?: Partial<SqlEditorLinterConfig>) {
    this.config = {
      enabled: true,
      maxCapacity: 4096,
      strictMode: true,
      traceTelemetry: true,
      ...config,
    };
    this.metrics = {
      operations: 0,
      cacheHits: 0,
      cacheMisses: 0,
      latencyMs: 0,
      warnings: [],
    };
  }

  public getConfig(): SqlEditorLinterConfig {
    return { ...this.config };
  }

  public getMetrics(): SqlEditorLinterMetrics {
    return { ...this.metrics, warnings: [...this.metrics.warnings] };
  }

  public reset(): void {
    this.records.clear();
    this.metrics.operations = 0;
    this.metrics.cacheHits = 0;
    this.metrics.cacheMisses = 0;
    this.metrics.latencyMs = 0;
    this.metrics.warnings = [];
  }

  public tokenizeSql(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('tokenizeSql invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in SqlEditorLinter.tokenizeSql');
      }
      return { ok: false, key, count: this.records.size };
    }
    if (payload !== undefined) {
      if (this.records.size >= this.config.maxCapacity && !this.records.has(key)) {
        const firstKey = this.records.keys().next().value;
        if (firstKey !== undefined) {
          this.records.delete(firstKey);
        }
      }
      this.records.set(key, { ...payload, updatedAt: Date.now() });
      this.metrics.cacheMisses += 1;
    } else if (this.records.has(key)) {
      this.metrics.cacheHits += 1;
    } else {
      this.metrics.cacheMisses += 1;
    }
    this.metrics.latencyMs += Math.max(0, Date.now() - start);
    return {
      ok: true,
      key,
      count: this.records.size,
      data: this.records.get(key),
    };
  }

  public formatQuery(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('formatQuery invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in SqlEditorLinter.formatQuery');
      }
      return { ok: false, key, count: this.records.size };
    }
    if (payload !== undefined) {
      if (this.records.size >= this.config.maxCapacity && !this.records.has(key)) {
        const firstKey = this.records.keys().next().value;
        if (firstKey !== undefined) {
          this.records.delete(firstKey);
        }
      }
      this.records.set(key, { ...payload, updatedAt: Date.now() });
      this.metrics.cacheMisses += 1;
    } else if (this.records.has(key)) {
      this.metrics.cacheHits += 1;
    } else {
      this.metrics.cacheMisses += 1;
    }
    this.metrics.latencyMs += Math.max(0, Date.now() - start);
    return {
      ok: true,
      key,
      count: this.records.size,
      data: this.records.get(key),
    };
  }

  public suggestCompletions(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('suggestCompletions invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in SqlEditorLinter.suggestCompletions');
      }
      return { ok: false, key, count: this.records.size };
    }
    if (payload !== undefined) {
      if (this.records.size >= this.config.maxCapacity && !this.records.has(key)) {
        const firstKey = this.records.keys().next().value;
        if (firstKey !== undefined) {
          this.records.delete(firstKey);
        }
      }
      this.records.set(key, { ...payload, updatedAt: Date.now() });
      this.metrics.cacheMisses += 1;
    } else if (this.records.has(key)) {
      this.metrics.cacheHits += 1;
    } else {
      this.metrics.cacheMisses += 1;
    }
    this.metrics.latencyMs += Math.max(0, Date.now() - start);
    return {
      ok: true,
      key,
      count: this.records.size,
      data: this.records.get(key),
    };
  }

  public lintSyntax(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('lintSyntax invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in SqlEditorLinter.lintSyntax');
      }
      return { ok: false, key, count: this.records.size };
    }
    if (payload !== undefined) {
      if (this.records.size >= this.config.maxCapacity && !this.records.has(key)) {
        const firstKey = this.records.keys().next().value;
        if (firstKey !== undefined) {
          this.records.delete(firstKey);
        }
      }
      this.records.set(key, { ...payload, updatedAt: Date.now() });
      this.metrics.cacheMisses += 1;
    } else if (this.records.has(key)) {
      this.metrics.cacheHits += 1;
    } else {
      this.metrics.cacheMisses += 1;
    }
    this.metrics.latencyMs += Math.max(0, Date.now() - start);
    return {
      ok: true,
      key,
      count: this.records.size,
      data: this.records.get(key),
    };
  }

  public extractTables(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('extractTables invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in SqlEditorLinter.extractTables');
      }
      return { ok: false, key, count: this.records.size };
    }
    if (payload !== undefined) {
      if (this.records.size >= this.config.maxCapacity && !this.records.has(key)) {
        const firstKey = this.records.keys().next().value;
        if (firstKey !== undefined) {
          this.records.delete(firstKey);
        }
      }
      this.records.set(key, { ...payload, updatedAt: Date.now() });
      this.metrics.cacheMisses += 1;
    } else if (this.records.has(key)) {
      this.metrics.cacheHits += 1;
    } else {
      this.metrics.cacheMisses += 1;
    }
    this.metrics.latencyMs += Math.max(0, Date.now() - start);
    return {
      ok: true,
      key,
      count: this.records.size,
      data: this.records.get(key),
    };
  }
}
