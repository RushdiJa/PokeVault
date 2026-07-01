/**
 * A simple time-based cache for API responses.
 *
 * Why cache? PokeAPI is free but rate-limited. Caching avoids hitting
 * the same URL twice within a short window (default: 5 minutes).
 */

type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {
  #entries = new Map<string, CacheEntry<unknown>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #ttlMs: number;

  /** @param ttlMs How long (in milliseconds) a cached entry stays valid. */
  constructor(ttlMs: number) {
    this.#ttlMs = ttlMs;
    this.#startReapLoop();
  }

  /** Store a value under a key (usually the full request URL). */
  add<T>(key: string, val: T): void {
    this.#entries.set(key, { createdAt: Date.now(), val });
  }

  /** Return a cached value, or undefined if missing or expired. */
  get<T>(key: string): T | undefined {
    const entry = this.#entries.get(key);
    if (!entry) {
      return undefined;
    }

    if (Date.now() - entry.createdAt >= this.#ttlMs) {
      this.#entries.delete(key);
      return undefined;
    }

    return entry.val as T;
  }

  /** Remove all entries older than the TTL. Runs on a timer in the background. */
  #reap(): void {
    const cutoff = Date.now() - this.#ttlMs;
    for (const [key, entry] of this.#entries) {
      if (entry.createdAt <= cutoff) {
        this.#entries.delete(key);
      }
    }
  }

  #startReapLoop(): void {
    this.#reapIntervalId = setInterval(() => this.#reap(), this.#ttlMs);
    // `.unref()` lets the process exit even if the timer is still running.
    this.#reapIntervalId.unref();
  }

  /** Stop the background cleanup timer (useful in tests). */
  stopReapLoop(): void {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = undefined;
    }
  }
}
