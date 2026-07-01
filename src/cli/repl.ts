import type { State } from "./state.js";

/**
 * Normalize user input into a command name and its arguments.
 *
 * "  Catch  Pikachu  " → ["catch", "pikachu"]
 */
export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .split(" ")
    .filter((word) => word.trim().length > 0);
}

/**
 * Start the Read-Eval-Print Loop (REPL).
 *
 * Flow for each line of input:
 *   1. Parse the line into a command + args
 *   2. Look up the command in state.commands
 *   3. Run the command's callback
 *   4. Show the prompt again
 *
 * Commands run one at a time (sequential queue) so async API calls
 * don't overlap and corrupt shared state.
 */
export async function startREPL(state: State): Promise<void> {
  let isClosed = false;
  let pendingCommand = Promise.resolve();

  state.rl.prompt();

  return new Promise((resolve) => {
    state.rl.on("close", () => {
      isClosed = true;
      resolve();
    });

    const handleLine = async (input: string): Promise<void> => {
      try {
        const [commandName, ...args] = cleanInput(input);
        const command = state.commands[commandName];

        if (command) {
          await command.callback(state, ...args);
        } else {
          console.log("Unknown command. Please try again.");
        }
      } catch {
        console.log("Something went wrong. Please try again.");
      }

      if (!isClosed) {
        state.rl.prompt();
      }
    };

    state.rl.on("line", (input) => {
      state.rl.pause();
      pendingCommand = pendingCommand
        .then(() => handleLine(input))
        .finally(() => {
          if (!isClosed) {
            state.rl.resume();
          }
        });
    });
  });
}
