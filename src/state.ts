import { createInterface, type Interface } from "readline";
import { getCommands, type CLICommand } from "./commands.js";

export type State = {
    rl: Interface;
    commands: Record<string, CLICommand>;
};

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });
    const commands = getCommands();

    return { rl, commands };
}

