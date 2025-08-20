

function convertPokemontoHtml(pokemon) {
    const bgColor = typeColors[pokemon.type];
    const bgColors = typeColors2[pokemon.type];
    return `
                 <ol class="pokemons">
                    <li class="pokemon" >
                        <div class="pokemon-header" style="background-color: ${bgColor}">
                            <span class="pokemon-number">#${pokemon.number.toString().padStart(3, '0')}</span>
                            <span class="pokemon-name">${pokemon.name}</span>
                             <div class="pokemon-types">
                                <ol class="pokemon-type">
                                     ${pokemon.types.map((type) => `<li class="type" style="background-color: ${typeColors2[type]}">${type}</li>`).join('') }
                                </ol>
                            </div>
                            <img class="pokemon-image" src= ${pokemon.photo} alt="Imagem do pokemon">
                        </div>
                       

                        <div class ="pokemonbody">
                        <div class="navegation">
                            <nav class="tabs">
                                <span class="about">About</span>
                                 <span class="base-stats">Base stats</span>
                                <span class="evolution">Evolution</span>
                                <span class="moves">Moves</span>
                         </nav>
                        </div>

                        <div class="extra-details">
                            <ol id="pokemonDetails" class="details-list">
                                <li class="detail-species"><span class=detail>Species</span> <span class="detail2" class="type-species">${pokemon.species}  </span></li>
                                <li class="detail-height"><span class=detail>Height</span>  <span class="detail2" class="number-height">${pokemon.height}</span> </li>
                                <li class="detail-weight"><span class=detail>Weight</span>  <span class="detail2"  class="number-weight">${pokemon.weight}</span></li>
                                <li class="detail-abilities"><span class=detail>Abilities</span><span class="detail2" class="type-abilities">${pokemon.abilities}</span></li>
                            </ol>
                         </div>
                         </div>          
                    </li>
                </ol>`
}

const pokemonList = document.getElementById('pokemon-card')

    const listItems = [];

    pokeApi.getPokemons().then ((pokemons = []) => {
         pokemonList.innerHTML += pokemons.map (convertPokemontoHtml).join ('')


   })
