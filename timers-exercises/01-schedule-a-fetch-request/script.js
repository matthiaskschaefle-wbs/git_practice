// Schedule a fetch request
// Every second, fetch one Pokémon from the PokéAPI and log { name, id }.
// Stop after the first 150 Pokémon.
// Endpoint: https://pokeapi.co/api/v2/pokemon/ + the counter (e.g. .../pokemon/1)
//
// Good practices for this file:
// - arrow functions (=>), async/await with try/catch and response.ok
// - small functions, each one with a single job

// STEP 1: Create a variable called counter and set it to 1
//   - use let (not const), because its value will change
let counter = 1;

// STEP 2: Create an async arrow function called fetchPokemon
//   - it receives one parameter: the Pokémon number (id)
//   - inside a try { } catch (error) { } block:
//   - await fetch the URL (use a template literal: `...pokemon/${id}`)
//   - check response.ok (throw an Error if it is false)
//   - await response.json() and RETURN the data
//   - in the catch: console.log the error
//   (Its only job is to fetch one Pokémon. Like getSinglePokemon in the correction.)
const fetchPokemon = async (id) => {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.log(error);
    }
};
// STEP 3: Create an async arrow function called logNextPokemon
//   - await fetchPokemon(counter) and save the result
//   - console.log an object with only the name and the id: { name: ..., id: ... }
//   - increase the counter by 1 (counter++)
//   - if counter is bigger than 150: stop the interval (clearInterval)
const logNextPokemon = async () => {
    if (counter > 150) {
        clearInterval(intervalId);
        return;
    }
    const pokemon = await fetchPokemon(counter);
    console.log({ name: pokemon.name, id: pokemon.id });
    counter++;
};
// STEP 4: Start the interval
//   - setInterval(logNextPokemon, 1000) runs logNextPokemon every second
//   - save what setInterval returns in a const called intervalId
//     (you need this id to stop it in STEP 3)
const intervalId = setInterval(logNextPokemon, 1000);











