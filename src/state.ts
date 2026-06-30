import { createInterface, type Interface } from "readline";
import type { CLICommand } from "./command.js";
import { getCommands } from "./commands.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "PokeVault > ",
  });

  return {
    rl,
    commands: getCommands(),
  };
}
