import { type State } from "./state.js"

export async function commandMapb(state: State) {
    let data;
    if (state.previousLocationsURL === null ) {
        console.log("you're on the first page");
        return;
    }
    data = await state.pokeAPI.fetchLocations(state.previousLocationsURL);
    state.nextLocationsURL = data.next;
    state.previousLocationsURL = data.previous;
    for (const result of data.results) {
        console.log(result.name);
    }
};