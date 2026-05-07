import type { CLICommand } from "./state.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "List of maps Next",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "List of maps Previous",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Explore location for pokemons",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "catch pokemon",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Inspect caught pokemon",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Show pokedex",
            callback: commandPokedex,
        },
    };
}