import { type State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.toLowerCase().split(" ").filter(word => word.trim().length > 0);
}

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
            try{
                const cleanedInput = cleanInput(input);
                const [commandName, ...args] = cleanedInput;
                const command = state.commands[commandName];

                if (command) {
                    await command.callback(state, ...args);
                } else {
                    console.log("Unknown command. Please try again.");
                }
            }
            catch {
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
