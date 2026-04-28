import { type State } from "./state.js"

export async function commandMap(state: State) {
    let data;

    if (state.nextLocationsURL === null && state.previousLocationsURL !== null) {
        console.log("you're on the last page");
        return;
    }
    if (!state.nextLocationsURL) {
        data = await state.pokeAPI.fetchLocations();
        state.nextLocationsURL = data.next;
        state.previousLocationsURL = data.previous;
    } else {
        data = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
        state.nextLocationsURL = data.next;
        state.previousLocationsURL = data.previous;
    }
    for (const result of data.results) {
        console.log(result.name);
    }
};