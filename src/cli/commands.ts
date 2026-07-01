import { commandCatch } from "../commands/catch.js";
import { commandExplore } from "../commands/explore.js";
import { commandExit } from "../commands/exit.js";
import { commandHelp } from "../commands/help.js";
import { commandInspect } from "../commands/inspect.js";
import { commandMap } from "../commands/map.js";
import { commandMapBack } from "../commands/mapb.js";
import type { CLICommand } from "./command.js";

/**
 * Central registry of all available commands.
 *
 * To add a new command:
 *   1. Create a handler in src/commands/
 *   2. Import it here
 *   3. Add an entry to the object below
 *
 * The REPL looks up commands by the object key (e.g. state.commands["catch"]).
 */
export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    help: {
      name: "help",
      description: "Display available commands",
      callback: commandHelp,
    },
    map: {
      name: "map",
      description: "Display the next 20 location areas",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Display the previous 20 location areas",
      callback: commandMapBack,
    },
    explore: {
      name: "explore",
      description: "Explore a location area",
      callback: commandExplore,
    },
    catch: {
      name: "catch",
      description: "Attempt to catch a pokemon",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "Inspect a pokemon you have caught",
      callback: commandInspect,
    },
  };
}
