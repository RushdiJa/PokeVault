import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import { commandExplore } from "./command_explore.js";
import type { State } from "./state.js";

describe("commandExplore", () => {
  const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);

  beforeEach(() => {
    consoleSpy.mockClear();
  });

  afterEach(() => {
    consoleSpy.mockClear();
  });

  test("prints the discovered pokemon names for a location", async () => {
    const state = {
      pokeAPI: {
        fetchLocation: vi.fn().mockResolvedValue({
          pokemon_encounters: [
            { pokemon: { name: "pikachu" } },
            { pokemon: { name: "eevee" } },
          ],
        }),
      },
    } as unknown as State;

    await commandExplore(state, "pastoria-city-area");

    expect(consoleSpy).toHaveBeenCalledWith("Exploring pastoria-city-area...");
    expect(consoleSpy).toHaveBeenCalledWith("Found Pokemon:");
    expect(consoleSpy).toHaveBeenCalledWith(" - pikachu");
    expect(consoleSpy).toHaveBeenCalledWith(" - eevee");
  });
});
