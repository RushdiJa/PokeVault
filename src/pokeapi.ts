import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private readonly cache: Cache;

  constructor(cache = new Cache(1000 * 60 * 5)) {
    this.cache = cache;
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area?limit=20`;
    const cached = this.cache.get<ShallowLocations>(url);

    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch locations: ${response.status}`);
    }

    const locations = await response.json() as ShallowLocations;
    this.cache.add(url, locations);
    return locations;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(url);

    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch location: ${response.status}`);
    }

    const location = await response.json() as Location;
    this.cache.add(url, location);
    return location;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cached = this.cache.get<Pokemon>(url);

    if (cached !== undefined) {
      return cached;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch pokemon: ${response.status}`);
    }

    const pokemon = await response.json() as Pokemon;
    this.cache.add(url, pokemon);
    return pokemon;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: unknown[];
  location: NamedAPIResource;
  names: unknown[];
  pokemon_encounters: PokemonEncounter[];
};

export type NamedAPIResource = {
  name: string;
  url: string;
};

export type PokemonEncounter = {
  pokemon: NamedAPIResource;
  version_details: unknown[];
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: PokemonStat[];
  types: PokemonType[];
};

export type PokemonStat = {
  base_stat: number;
  stat: NamedAPIResource;
};

export type PokemonType = {
  slot: number;
  type: NamedAPIResource;
};
