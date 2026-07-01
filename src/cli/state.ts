import { createInterface, type Interface } from "readline";
import { PokeAPI } from "../api/pokeapi.js";
import type { Pokemon } from "../api/types.js";
import { getCommands } from "./commands.js";
import type { CLICommand } from "./command.js";

/**
 * Shared application state passed to every command.
 *
 * Think of this as the "game save" — it holds the REPL, API client,
 * pagination cursors, and the pokemon the user has caught.
 */
export type State = {
  /** Readline interface for reading user input from stdin. */
  rl: Interface;
  /** Lookup table: command name → command definition. */
  commands: Record<string, CLICommand>;
  /** HTTP client forpokeapi.co. */
  pokeAPI: PokeAPI;
  /** URL for the next page of locations (set by `map`). */
  nextLocationsURL: string | null;
  /** URL for the previous page of locations (set by `map`). */
  prevLocationsURL: string | null;
  /** Caught pokemon keyed by name — no API call needed for `inspect`. */
  pokedex: Record<string, Pokemon>;
};

/** Create a fresh State with defaults. Called once at startup in main.ts. */
export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "PokeVault > ",
  });

  return {
    rl,
    commands: getCommands(),
    pokeAPI: new PokeAPI(),
    nextLocationsURL: null,
    prevLocationsURL: null,
    pokedex: {},
  };
}
