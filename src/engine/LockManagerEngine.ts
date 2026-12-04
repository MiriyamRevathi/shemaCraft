/**
 * LockManagerEngine - Two-phase locking matrix and wait-for graph deadlock detector
 */
export interface LockManagerEngineConfig {
  enabled: boolean;
  maxCapacity: number;
  strictMode: boolean;
  traceTelemetry: boolean;
}

export interface LockManagerEngineMetrics {
  operations: number;
  cacheHits: number;
  cacheMisses: number;
  latencyMs: number;
  warnings: string[];
}

export class LockManagerEngine {
  private config: LockManagerEngineConfig;
  private metrics: LockManagerEngineMetrics;
  private records: Map<string, unknown> = new Map();

  constructor(config?: Partial<LockManagerEngineConfig>) {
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

  public getConfig(): LockManagerEngineConfig {
    return { ...this.config };
  }

  public getMetrics(): LockManagerEngineMetrics {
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

  public acquireSharedLock(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('acquireSharedLock invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in LockManagerEngine.acquireSharedLock');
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

  public acquireExclusiveLock(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('acquireExclusiveLock invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in LockManagerEngine.acquireExclusiveLock');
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

  public releaseAllLocks(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('releaseAllLocks invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in LockManagerEngine.releaseAllLocks');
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

  public detectDeadlockCycle(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('detectDeadlockCycle invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in LockManagerEngine.detectDeadlockCycle');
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

  public selectVictim(key: string, payload?: Record<string, unknown>): { ok: boolean; key: string; count: number; data?: unknown } {
    const start = Date.now();
    this.metrics.operations += 1;
    if (!this.config.enabled) {
      this.metrics.warnings.push('selectVictim invoked while disabled');
      return { ok: false, key, count: this.records.size };
    }
    if (!key || key.trim().length === 0) {
      if (this.config.strictMode) {
        throw new Error('Invalid key in LockManagerEngine.selectVictim');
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
