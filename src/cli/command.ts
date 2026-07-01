import type { State } from "./state.js";

/**
 * Shape of every CLI command.
 *
 * - `name`        — what the user types (e.g. "catch")
 * - `description` — shown by the `help` command
 * - `callback`    — async function that runs when the command is invoked
 *
 * `...args` collects any extra words the user typed after the command name.
 */
export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};
