import { type State } from "./state.js"

export async function commandCatch(state: State, pokemonName: string) {
    if (!pokemonName) {
        console.log(`Missing pokemon name`);
        return;
    }
    try {
        const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
        const baseExp = pokemon.base_experience;
        console.log(`Throwing a Pokeball at ${pokemon.name}...`);
        const baseExpChance = 1 - Math.max(0.05, (1 - baseExp / 300));
        const catchChance = 1 - Math.random();

        if (catchChance < baseExpChance) {
            console.log(`${pokemon.name} escaped!`);
        } else {
            console.log(`${pokemon.name} was caught!`);
            state.pokedex[pokemon.name] = pokemon;
        }
    } catch(err) {
        console.log(err);
    }
};