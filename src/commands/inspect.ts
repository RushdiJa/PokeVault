import type { State } from "../cli/state.js";

/**
 * Show details for a pokemon the user has already caught.
 *
 * Usage: inspect <pokemon-name>
 *
 * Reads from state.pokedex — no API call. This mirrors real Pokedex
 * behavior: you can only inspect pokemon you've seen/caught.
 */
export async function commandInspect(
  state: State,
  pokemonName?: string,
): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a pokemon name.");
    return;
  }

  const pokemon = state.pokedex[pokemonName];

  if (!pokemon) {
    console.log("you have not caught that pokemon");
    return;
  }

  console.log(`Name: ${pokemon.name}`);
  console.log(`Height: ${pokemon.height}`);
  console.log(`Weight: ${pokemon.weight}`);

  console.log("Stats:");
  for (const stat of pokemon.stats) {
    console.log(`  -${stat.stat.name}: ${stat.base_stat}`);
  }

  console.log("Types:");
  for (const typeEntry of pokemon.types) {
    console.log(`  - ${typeEntry.type.name}`);
  }
}
