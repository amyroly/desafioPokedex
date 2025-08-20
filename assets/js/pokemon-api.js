const pokeApi = {};

function convertPokeApiDetailToPokemon(pokeDetail) {
  const pokemon = new Pokemon();

  pokemon.name = pokeDetail.name;
  pokemon.number = pokeDetail.id;

  const types = pokeDetail.types.map((slot) => slot.type.name);
  pokemon.types = types;
  pokemon.type = types[0];

  // imagem com fallback
  pokemon.photo = pokeDetail.sprites.other.dream_world?.front_default

  // conversões
  pokemon.height = (pokeDetail.height / 10).toFixed(1) + " m";
  pokemon.weight = (pokeDetail.weight / 10).toFixed(1) + " kg";

  // abilities (lista simples)
  pokemon.abilities = pokeDetail.abilities.map((response) => response.ability.name).join(", ");

  // retorna Promise porque busca species
  return fetch(pokeDetail.species.url)
    .then((response) => response.json())
    .then((speciesData) => {
      const genusObj = speciesData.genera.find((g) => g.language.name === "en");
      pokemon.species = genusObj ? genusObj.genus : speciesData.name;
      return pokemon;
    });
}

// Pega o detalhe de um Pokémon específico
pokeApi.getPokemonsDetail = (pokemon) => {
    return fetch(pokemon.url)
        .then(response => response.json())
        .then(convertPokeApiDetailToPokemon)
}

// Pega a lista de Pokémons e seus detalhes
pokeApi.getPokemons = (offset = 0, limit = 24) => {
    const url = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`

    return fetch(url)
        .then(response => response.json())
        .then(jsonBody => jsonBody.results)
        .then(pokemons => pokemons.map(pokeApi.getPokemonsDetail)) // array de Promises
        .then(detailRequests => Promise.all(detailRequests))       // espera todas resolverem
        .then((pokemonDetails) => pokemonDetails)
}

const typeColors = {
  grass: "#77c850",
  poison: "#a040a0",
  fire: "#f08030",
  water: "#6890f0",
  bug: "#a8b820",
  normal: "#a8a878",
  electric: "#f8d030",
  fairy: "#ee99ac",
  fighting: "#c03028",
  psychic: "#f85888",
  ground: "#e0c068",
  rock: "#b8a038",
  ghost: "#705898",
  ice: "#98d8d8",
  dragon: "#7038f8",
  dark: "#705848",
  steel: "#b8b8d0",
  flying: "#a890f0"
};

const typeColors2 = {
  grass: "#b5ee9bff",
  poison: "#a755a7ff",
  fire: "#f19757ff",
  water: "#8ba9f0ff",
  bug: "#b1bb5aff",
  normal: "#adad8eff",
  electric: "#f8d95dff",
  fairy: "#f7c9d3ff",
  fighting: "#c05d58ff",
  psychic: "#f382a4ff",
  ground: "#ecd594ff",
  rock: "#b6a660ff",
  ghost: "#7e6f97ff",
  ice: "#b9dbdbff",
  dragon: "#9c78f1ff",
  dark: "#70635bff",
  steel: "#c8c8d3ff",
  flying: "#cfc3f3ff"
};