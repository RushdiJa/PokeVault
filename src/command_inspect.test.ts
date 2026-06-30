import { describe, expect, test, vi, beforeEach, afterEach } from "vitest";
import { commandInspect } from "./command_inspect.js";
import type { State } from "./state.js";

describe("commandInspect", () => {
  const consoleSpy = vi.spyOn(console, "log").mockImplementation(() => undefined);

  beforeEach(() => {
    consoleSpy.mockClear();
  });

  afterEach(() => {
    consoleSpy.mockClear();
  });

  test("prints a message when no pokemon name is provided", async () => {
    const state = { pokedex: {} } as State;

    await commandInspect(state);

    expect(consoleSpy).toHaveBeenCalledWith("Please provide a pokemon name.");
  });

  test("prints a message when the pokemon has not been caught", async () => {
    const state = { pokedex: {} } as State;

    await commandInspect(state, "pidgey");

    expect(consoleSpy).toHaveBeenCalledWith("you have not caught that pokemon");
  });

  test("prints pokemon details when it has been caught", async () => {
    const state = {
      pokedex: {
        pidgey: {
          name: "pidgey",
          base_experience: 50,
          height: 3,
          weight: 18,
          stats: [
            { base_stat: 40, stat: { name: "hp", url: "" } },
            { base_stat: 45, stat: { name: "attack", url: "" } },
          ],
          types: [
            { slot: 1, type: { name: "normal", url: "" } },
            { slot: 2, type: { name: "flying", url: "" } },
          ],
        },
      },
    } as unknown as State;

    await commandInspect(state, "pidgey");

    expect(consoleSpy).toHaveBeenCalledWith("Name: pidgey");
    expect(consoleSpy).toHaveBeenCalledWith("Height: 3");
    expect(consoleSpy).toHaveBeenCalledWith("Weight: 18");
    expect(consoleSpy).toHaveBeenCalledWith("Stats:");
    expect(consoleSpy).toHaveBeenCalledWith("  -hp: 40");
    expect(consoleSpy).toHaveBeenCalledWith("  -attack: 45");
    expect(consoleSpy).toHaveBeenCalledWith("Types:");
    expect(consoleSpy).toHaveBeenCalledWith("  - normal");
    expect(consoleSpy).toHaveBeenCalledWith("  - flying");
  });
});
