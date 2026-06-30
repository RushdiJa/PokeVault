import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  pokemonName?: string,
): Promise<void> {
  if (!pokemonName) {
    console.log("Please provide a pokemon name.");
    return;
  }

  const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);

  console.log(`Throwing a Pokeball at ${pokemon.name}...`);

  if (Math.random() > pokemon.base_experience / 300) {
    state.pokedex[pokemon.name] = pokemon;
    console.log(`${pokemon.name} was caught!`);
  } else {
    console.log(`${pokemon.name} escaped!`);
  }
}
