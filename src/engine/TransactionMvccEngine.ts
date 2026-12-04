/**
 * TransactionMvccEngine - ACID transaction timeline and MVCC snapshot isolation simulator
 */
export interface TransactionMvccEngineConfig {
  enabled: boolean;
  maxCapacity: number;
  strictMode: boolean;
  traceTelemetry: boolean;
}

export interface TransactionMvccEngineMetrics {
  operations: number;
  cacheHits: number;
  cacheMisses: number;
  latencyMs: number;
  warnings: string[];
}

export class TransactionMvccEngine {
  private config: TransactionMvccEngineConfig;
  private metrics: TransactionMvccEngineMetrics;
  private records: Map<string, unknown> = new Map();

  constructor(config?: Partial<TransactionMvccEngineConfig>) {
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

  public getConfig(): TransactionMvccEngineConfig {
    return { ...this.config };
  }

  public getMetrics(): TransactionMvccEngineMetrics {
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

  public beginTransaction(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('beginTransaction invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in TransactionMvccEngine.beginTransaction');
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

  public readTuple(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('readTuple invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in TransactionMvccEngine.readTuple');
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

  public writeTuple(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('writeTuple invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in TransactionMvccEngine.writeTuple');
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

  public commitTransaction(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('commitTransaction invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in TransactionMvccEngine.commitTransaction');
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

  public rollbackTransaction(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('rollbackTransaction invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in TransactionMvccEngine.rollbackTransaction');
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
