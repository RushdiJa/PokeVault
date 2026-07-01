import type { State } from "../cli/state.js";

/** Exit the REPL and terminate the process. */
export async function commandExit(state: State): Promise<void> {
  console.log("Closing the Pokedex... Goodbye!");
  state.rl.close();
  process.exit(0);
}
