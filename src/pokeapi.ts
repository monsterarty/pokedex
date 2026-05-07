import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private static myCache = new Cache(5000);
  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const myURL = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cachedData = PokeAPI.myCache.get<ShallowLocations>(myURL);
    if (cachedData) {
      return cachedData;
    }
    const response = await fetch(myURL);
    if (!response.ok) {
      throw new Error(`Response error: ${response.status}`); 
    }
    const data: ShallowLocations = await response.json();
    PokeAPI.myCache.add(myURL, data);
    return data; 
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const myURL = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cachedData = PokeAPI.myCache.get<Location>(myURL);
    if (cachedData) {
      return cachedData;
    }
    const response = await fetch(myURL);
    if (!response.ok) {
      throw new Error(`Response error: ${response.status}`); 
    }
    const data: Location = await response.json();
    PokeAPI.myCache.add(myURL, data);
    return data; 
  }

  async fetchPokemon(pokemonName: string | null): Promise<Pokemon> {
    const myURL = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cachedData = PokeAPI.myCache.get<Pokemon>(myURL);
    if (cachedData) {
      return cachedData;
    }
    const response = await fetch(myURL);
    if (!response.ok) {
      throw new Error(`Response error: ${response.status}`);
    }
    const data: Pokemon = await response.json();
    PokeAPI.myCache.add(myURL, data);
    return data;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { 
    name: string; 
    url: string; 
  }[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    }
  }[];
  types: {
    type: {
      name: string;
    }
  }[];
};