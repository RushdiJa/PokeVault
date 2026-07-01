import type { State } from "../cli/state.js";

/**
 * Show the next page of location areas from PokeAPI.
 *
 * Pagination URLs are stored in state so `map` and `mapb` can
 * move forward and backward through the list.
 */
export async function commandMap(state: State): Promise<void> {
  const locations = await state.pokeAPI.fetchLocations(
    state.nextLocationsURL ?? undefined,
  );

  state.nextLocationsURL = locations.next;
  state.prevLocationsURL = locations.previous;

  for (const location of locations.results) {
    console.log(location.name);
  }
}
