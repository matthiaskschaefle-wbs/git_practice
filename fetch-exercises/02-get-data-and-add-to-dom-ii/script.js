// Fetch API: GET data and add to DOM II
// API docs: https://pokeapi.co/
// List endpoint: https://pokeapi.co/api/v2/pokemon?limit=150

// STEP 1: Grab the <div id="pokemon-container"> and save it in a variable
const pokemonContainer = document.querySelector('#pokemon-container');


// STEP 2: Fetch the list of the first 150 Pokémon
//   - each item only has a name and a url (no image, no type!)
fetch('https://pokeapi.co/api/v2/pokemon?limit=150')
    // STEP 3: Loop over data.results with forEach
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        data.results.forEach(function (pokemon) {
            //   For each Pokémon, fetch its url to get the details
            fetch(pokemon.url)
                .then(function (response) {
                    return response.json();
                })
                .then(function (details) {
                    const pokemonInfo = {
                        name: details.name,
                        image: details.sprites.front_default,
                        //     - the type (look inside types: it is an array!)
                        type: details.types[0].type.name
                    };

                    // STEP 4: Build one card per Pokémon and append it to the container
                    //   - a <div> for the card (give it Tailwind classes, e.g. bg-white rounded shadow p-4 text-center)
                    const card = document.createElement("div");
                    card.classList.add("bg-white", "rounded", "shadow", "p-4", "text-center");
                    pokemonContainer.append(card);
                    // - the image (look inside sprites)
                    const img = document.createElement("img");
                    //   - an <img> with the image (set img.src)
                    img.src = pokemonInfo.image;
                    card.append(img);
                    // - the name
                    //   - an <h2> with the name
                    const nameInfo = document.createElement("h2");
                    nameInfo.textContent = pokemonInfo.name;
                    card.append(nameInfo);
                    //   - a <p> with the type
                    const typeInfo = document.createElement("p");
                    typeInfo.textContent = pokemonInfo.type;
                    card.append(typeInfo);
                });
            // console.log(pokemonInfo);
            //   - console.log the details to find:
            // console.log(details);                
        });
        // console.log(data);
        //   - console.log the data: the list is inside data.results
    });







// BONUS: the cards can arrive in a random order, because each fetch
// finishes at a different time. Can you keep them in order (1 to 150)?
