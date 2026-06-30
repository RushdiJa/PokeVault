import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import { commandCatch } from "./command_catch.js";
import type { State } from "./state.js";

describe("commandCatch", () => {
  const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);
  const randomSpy = vi.spyOn(Math, "random");

  beforeEach(() => {
    consoleSpy.mockClear();
    randomSpy.mockReset();
  });

  afterEach(() => {
    consoleSpy.mockClear();
    randomSpy.mockReset();
  });

  test("prints a message when no pokemon name is provided", async () => {
    const state = {} as State;

    await commandCatch(state);

    expect(consoleSpy).toHaveBeenCalledWith("Please provide a pokemon name.");
  });

  test("adds the pokemon to the pokedex when caught", async () => {
    randomSpy.mockReturnValue(0.5);

    const pokemon = { name: "pikachu", base_experience: 112 };
    const state = {
      pokeAPI: {
        fetchPokemon: vi.fn().mockResolvedValue(pokemon),
      },
      pokedex: {},
    } as unknown as State;

    await commandCatch(state, "pikachu");

    expect(consoleSpy).toHaveBeenCalledWith("Throwing a Pokeball at pikachu...");
    expect(consoleSpy).toHaveBeenCalledWith("pikachu was caught!");
    expect(state.pokedex.pikachu).toEqual(pokemon);
  });

  test("does not add the pokemon to the pokedex when it escapes", async () => {
    randomSpy.mockReturnValue(0.1);

    const pokemon = { name: "pikachu", base_experience: 112 };
    const state = {
      pokeAPI: {
        fetchPokemon: vi.fn().mockResolvedValue(pokemon),
      },
      pokedex: {},
    } as unknown as State;

    await commandCatch(state, "pikachu");

    expect(consoleSpy).toHaveBeenCalledWith("Throwing a Pokeball at pikachu...");
    expect(consoleSpy).toHaveBeenCalledWith("pikachu escaped!");
    expect(state.pokedex.pikachu).toBeUndefined();
  });
});
