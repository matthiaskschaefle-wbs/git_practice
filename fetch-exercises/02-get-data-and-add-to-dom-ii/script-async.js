// Fetch API: GET data and add to DOM II (async/await version)
// Same result as script.js, written with async/await instead of .then
// Open index-async.html to test this file
// List endpoint: https://pokeapi.co/api/v2/pokemon?limit=150

// STEP 1: Grab the <div id="pokemon-container"> and save it in a variable
const pokemonContainer = document.querySelector('#pokemon-container');


// STEP 2: Create an async function called getPokemon
async function getPokemon() {
  //   - open a try { } catch (error) { } block inside it
  try {
    // STEP 3 (inside try): fetch the LIST
    //   - await fetch(list url) -> save in response
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=150");
    //   - check response.ok (throw an Error if it is false)
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    //   - await response.json() -> save in data
    const data = await response.json();
    // STEP 4 (inside try): loop over data.results with a for...of loop
    //   for (const pokemon of data.results) { ... }
    for (const pokemon of data.results) {
      //   Why not forEach? "await" does not wait inside a forEach callback,
      //   but it does wait inside a for...of loop. That is also why the cards will come out in order (1 to 150): the bonus for free!
      // STEP 5 (inside the loop): fetch the DETAILS of this Pokémon
      //   - await fetch(pokemon.url) -> save in detailsResponse
      const detailsResponse = await fetch(pokemon.url);
      //   - await detailsResponse.json() -> save in details
      const details = await detailsResponse.json();
      // STEP 6 (inside the loop): build the pokemonInfo object
      //   name, image, type (same paths as in script.js)
      const pokemonInfo = {
        name: details.name,
        image: details.sprites.front_default,
        type: details.types[0].type.name
      };

      // STEP 7 (inside the loop): build the card and append it
      //   card (div) + img + h2 + p, with your Tailwind classes
      const card = document.createElement("div");
      card.classList.add("bg-white", "rounded", "shadow", "p-4", "text-center");
      pokemonContainer.append(card);

      const img = document.createElement("img");
      img.src = pokemonInfo.image;
      card.append(img);

      const nameInfo = document.createElement("h2");
      nameInfo.textContent = pokemonInfo.name;
      card.append(nameInfo);

      const typeInfo = document.createElement("p");
      typeInfo.textContent = pokemonInfo.type;
      card.append(typeInfo);
    }
  } catch (error) {
    console.log(error);
  }
}
// STEP 8: Call the function, outside of it: getPokemon();
getPokemon();

















