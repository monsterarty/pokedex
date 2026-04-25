import { createInterface } from "readline";
import { getCommands } from "./commands.js";

export function cleanInput(input: string): string[] {
    return input.toLocaleLowerCase().trim().split(" ");
}
export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > ",
    });

    rl.prompt()
    rl.on("line", (input) => {
        const words = cleanInput(input);

        rl.prompt();
        if (words.length === 0) {
            rl.prompt();
            return;
        }
        const commands = getCommands();
        const command = commands[words[0]]

        if (!command) {
            console.log("Unknown command");
            rl.prompt();
            return;
        }
        command.callback(commands);
        rl.prompt();
        
    });
}