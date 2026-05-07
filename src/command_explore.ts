import { type State } from "./state.js"

export async function commandExplore(state: State, locationName: string) {
    if (!locationName) {
        console.log(`Missing location name`);
        return;
    }
    try {
        console.log(`Exploring ${locationName}...`);
        const encounters = (await state.pokeAPI.fetchLocation(locationName)).pokemon_encounters;
        if (encounters) {
            console.log(`Found Pokemon:`);
        } else {
            console.log(`No pokemon found...`);
            return;
        }
        for (const item of encounters) {
            console.log(` - ${item.pokemon.name}`);
        }
    } catch(err) {
        console.log(err);
    }
};