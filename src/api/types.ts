/**
 * TypeScript types that describe JSON responses frompokeapi.co.
 *
 * We only model the fields our app actually uses. The real API returns
 * much more data — these types act as a contract between the API and our code.
 */

/** A lightweight reference to another API resource (name + URL). */
export type NamedAPIResource = {
  name: string;
  url: string;
};

/** Paginated list of location areas (used by the `map` command). */
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
};

/** One pokemon found at a location (used by the `explore` command). */
export type PokemonEncounter = {
  pokemon: NamedAPIResource;
  version_details: unknown[];
};

/** Full location-area details from GET /location-area/{name}. */
export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: unknown[];
  location: NamedAPIResource;
  names: unknown[];
  pokemon_encounters: PokemonEncounter[];
};

/** A single base stat entry from GET /pokemon/{name}. */
export type PokemonStat = {
  base_stat: number;
  stat: NamedAPIResource;
};

/** A single type entry from GET /pokemon/{name}. */
export type PokemonType = {
  slot: number;
  type: NamedAPIResource;
};

/**
 * Pokemon data we fetch from the API and store in the user's Pokedex.
 * Fields like height, weight, stats, and types are saved on catch so
 * `inspect` can display them without another network request.
 */
export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: PokemonStat[];
  types: PokemonType[];
};
