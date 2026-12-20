let pokemons = [
    "Bulbasaur", "Ivysaur", "Venusaur", "Charmander", "Charmeleon", "Charizard",
    "Squirtle", "Wartortle", "Blastoise", "Caterpie", "Metapod", "Butterfree",
];

console.log();

console.log("Listando Pokémons");
for (let index = 0; index < pokemons.length; index++) {
    console.log(pokemons[index]);
}

pokemons.push("Weedle");
pokemons.push("Kakuna");
pokemons.push("Beedrill");

console.log(pokemons);

pokemons.pop("Weedle");
pokemons.pop("Kakuna");
pokemons.pop("Beedrill");


console.log(pokemons);