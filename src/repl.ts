import { createInterface } from "readline";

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
        if (!words[0]) {
            rl.prompt();
        } else {
            console.log(`\nYour command was: ${words[0]}`);
            rl.prompt();
        }
    });

}