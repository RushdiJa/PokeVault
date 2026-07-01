import type { State } from "../cli/state.js";

/**
 * Look up a location area and list the pokemon found there.
 *
 * Usage: explore <location-name>
 * Example: explore cerulean-city-area
 */
export async function commandExplore(
  state: State,
  locationName?: string,
): Promise<void> {
  if (!locationName) {
    console.log("Please provide a location area.");
    return;
  }

  console.log(`Exploring ${locationName}...`);

  const location = await state.pokeAPI.fetchLocation(locationName);

  console.log("Found Pokemon:");
  for (const encounter of location.pokemon_encounters) {
    console.log(` - ${encounter.pokemon.name}`);
  }
}
