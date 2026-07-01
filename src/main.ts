/**
 * Application entry point.
 *
 * Startup flow:
 *   main.ts  →  initState()  →  startREPL()
 *                  │                  │
 *                  ├─ creates PokeAPI client
 *                  ├─ registers commands
 *                  └─ opens readline prompt
 */
import { startREPL } from "./cli/repl.js";
import { initState } from "./cli/state.js";

async function main(): Promise<void> {
  const state = initState();
  await startREPL(state);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
