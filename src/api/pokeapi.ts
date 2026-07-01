import { Cache } from "./cache.js";
import type { Location, Pokemon, ShallowLocations } from "./types.js";

const BASE_URL = "https://pokeapi.co/api/v2";
const CACHE_TTL_MS = 1000 * 60 * 5; // 5 minutes

/**
 * Client for the PokeAPI REST API.
 *
 * Each public method maps to one API endpoint. All network calls go through
 * `fetchJSON`, which handles caching and error checking in one place.
 */
export class PokeAPI {
  private readonly cache: Cache;

  constructor(cache = new Cache(CACHE_TTL_MS)) {
    this.cache = cache;
  }

  /** GET /location-area?limit=20 — paginated list of location areas. */
  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${BASE_URL}/location-area?limit=20`;
    return this.fetchJSON<ShallowLocations>(url);
  }

  /** GET /location-area/{name} — pokemon encounters at one location. */
  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${BASE_URL}/location-area/${locationName}`;
    return this.fetchJSON<Location>(url);
  }

  /** GET /pokemon/{name} — full pokemon details used by catch & inspect. */
  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${BASE_URL}/pokemon/${pokemonName}`;
    return this.fetchJSON<Pokemon>(url);
  }

  /**
   * Shared fetch helper: check cache → fetch → parse JSON → store in cache.
   * Generic `<T>` lets TypeScript know what shape the response has.
   */
  private async fetchJSON<T>(url: string): Promise<T> {
    const cached = this.cache.get<T>(url);
    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`API request failed (${response.status}): ${url}`);
    }

    const data = (await response.json()) as T;
    this.cache.add(url, data);
    return data;
  }
}
