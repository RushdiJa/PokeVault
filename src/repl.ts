import { type State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.toLowerCase().split(" ").filter(word => word.trim().length > 0);
}

export function startREPL(state: State): void {
    state.rl.prompt();
    
    state.rl.on("line", (input) => {
        try{
            const cleanedInput = cleanInput(input);
            const command = state.commands[cleanedInput[0]];

            if (command) {
                command.callback(state.commands);
            } else {
                console.log("Unknown command. Please try again.");
            }
        }
        catch {
            console.log("Unknown command. Please try again.");
        }
        state.rl.prompt();
    });
}
