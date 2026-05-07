import { createInterface, type Interface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";

export type CLICommand = {
    name: string;
    description: string;
    callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
    pokeAPI: PokeAPI;
    nextLocationsURL: string | null;
    previousLocationsURL: string | null;
    pokedex: Record<string, Pokemon>;
};

export type Pokemon = {
    name: string;
};

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    const commands = getCommands();
    const pokeAPI = new PokeAPI();
    const nextLocationsURL = null;
    const previousLocationsURL = null;
    const pokedex = {};
    

    return { rl, commands, pokeAPI, nextLocationsURL, previousLocationsURL, pokedex };
}

