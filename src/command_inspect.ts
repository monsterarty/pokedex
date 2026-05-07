import { type State } from "./state.js"

export async function commandInspect(state: State, pokemonName: string) {
    if (!pokemonName) {
        console.log(`Missing pokemon name`);
        return;
    }
    if (!(pokemonName in state.pokedex)) {
        console.log(`You havent caught pokemon ${pokemonName}!`);
        return;
    }
    try {
        const caughtPokemon = state.pokedex[pokemonName];
        console.log(`Name: ${caughtPokemon.name}`);
        console.log(`Height: ${caughtPokemon.height}`);
        console.log(`Weight: ${caughtPokemon.weight}`);
        console.log(`Stats:`);
        for (const stat of caughtPokemon.stats) {
            console.log(` - ${stat.stat.name}: ${stat.base_stat}`);
        }
        console.log(`Types:`);
        for (const type of caughtPokemon.types) {
            console.log(` - ${type.type.name}`);
        }
    } catch(err) {
        console.log(err);
    }
};