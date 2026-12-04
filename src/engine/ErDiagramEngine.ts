/**
 * ErDiagramEngine - Visual ER diagram graph & cardinality validation engine
 */
export interface ErDiagramEngineConfig {
  enabled: boolean;
  maxCapacity: number;
  strictMode: boolean;
  traceTelemetry: boolean;
}

export interface ErDiagramEngineMetrics {
  operations: number;
  cacheHits: number;
  cacheMisses: number;
  latencyMs: number;
  warnings: string[];
}

export class ErDiagramEngine {
  private config: ErDiagramEngineConfig;
  private metrics: ErDiagramEngineMetrics;
  private records: Map<string, unknown> = new Map();

  constructor(config?: Partial<ErDiagramEngineConfig>) {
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

  public getConfig(): ErDiagramEngineConfig {
    return { ...this.config };
  }

  public getMetrics(): ErDiagramEngineMetrics {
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

  public addEntity(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('addEntity invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in ErDiagramEngine.addEntity');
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

  public linkEntities(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('linkEntities invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in ErDiagramEngine.linkEntities');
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

  public validateCardinality(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('validateCardinality invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in ErDiagramEngine.validateCardinality');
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

  public exportLayout(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('exportLayout invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in ErDiagramEngine.exportLayout');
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

  public computeBounds(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('computeBounds invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in ErDiagramEngine.computeBounds');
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
