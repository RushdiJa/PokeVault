import type { State } from "../cli/state.js";

/** Higher base_experience = lower catch rate. 300 is the scaling factor. */
const CATCH_DIFFICULTY = 300;

/**
 * Attempt to catch a pokemon.
 *
 * Usage: catch <pokemon-name>
 *
 * 1. Fetch pokemon data from the API (includes stats, types, etc.)
 * 2. Roll Math.random() against base_experience for catch chance
 * 3. On success, store the full Pokemon object in state.pokedex
 */
export async function commandCatch(
  state: State,
  pokemonName?: string,
): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a pokemon name.");
    return;
  }

  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

  // Always print this *before* the random roll (assignment requirement).
  console.log(`Throwing a Pokeball at ${pokemon.name}...`);

  const caught = Math.random() > pokemon.base_experience / CATCH_DIFFICULTY;

  if (caught) {
    state.pokedex[pokemon.name] = pokemon;
    console.log(`${pokemon.name} was caught!`);
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}
