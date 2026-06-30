import * as readline from "node:readline";


export function cleanInput(input: string): string[] {
    return input.toLowerCase().split(" ").filter(word => word.trim().length > 0);
}

export interface ReadlineOptions {
    input: NodeJS.ReadableStream;
    output: NodeJS.WritableStream;
    prompt: string;
}
export function startREPL(): void {
    const options: ReadlineOptions = {
        input: process.stdin,
        output: process.stdout,
        prompt: "PokeVault > ",
    };

    const rl = readline.createInterface({
        input: options.input,
        output: options.output,
        prompt: options.prompt,
    });
    
    rl.prompt();
    
    rl.on("line", (input) => {
        const list_input: string[] = cleanInput(input);
        console.log(`Your command was: ${list_input[0] || "none"}`)
        rl.prompt();
    });
}