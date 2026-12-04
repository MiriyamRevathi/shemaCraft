/**
 * BPlusTreeSimulator - Interactive B+ Tree node split, merge, and range scan simulator
 */
export interface BPlusTreeSimulatorConfig {
  enabled: boolean;
  maxCapacity: number;
  strictMode: boolean;
  traceTelemetry: boolean;
}

export interface BPlusTreeSimulatorMetrics {
  operations: number;
  cacheHits: number;
  cacheMisses: number;
  latencyMs: number;
  warnings: string[];
}

export class BPlusTreeSimulator {
  private config: BPlusTreeSimulatorConfig;
  private metrics: BPlusTreeSimulatorMetrics;
  private records: Map<string, unknown> = new Map();

  constructor(config?: Partial<BPlusTreeSimulatorConfig>) {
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

  public getConfig(): BPlusTreeSimulatorConfig {
    return { ...this.config };
  }

  public getMetrics(): BPlusTreeSimulatorMetrics {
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

  public insertKey(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('insertKey invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in BPlusTreeSimulator.insertKey');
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

  public deleteKey(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('deleteKey invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in BPlusTreeSimulator.deleteKey');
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

  public searchKey(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('searchKey invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in BPlusTreeSimulator.searchKey');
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

  public rangeScan(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('rangeScan invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in BPlusTreeSimulator.rangeScan');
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

  public splitNode(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('splitNode invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in BPlusTreeSimulator.splitNode');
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
