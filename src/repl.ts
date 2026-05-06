import { type State } from "./state.js";

export function cleanInput(input: string): string[] {
    return input.toLocaleLowerCase().trim().split(/\s+/);
}
export async function startREPL(state: State) {
    const rl = state.rl;
    const commands = state.commands;

    rl.prompt()
    rl.on("line", async (input) => {
        const words = cleanInput(input);

        if (words.length === 0) {
            rl.prompt();
            return;
        }

        const command = commands[words[0]]

        if (!command) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }

        try {
            await command.callback(state, words[1]);
        } catch (err) {
            throw new Error(`Error occured on command callback ${err}`);
        }
        rl.prompt();
    });
}