let pokemons = [
    "Bulbasaur", "Ivysaur", "Venusaur", "Charmander", "Charmeleon", "Charizard",
    "Squirtle", "Wartortle", "Blastoise", "Caterpie", "Metapod", "Butterfree",
];

let timePokemon = [
    ["Bulbasaur", "Macho", "Nivel 5"],
    ["Ivysaur", "Fêmea",  "Nivel 16"],
    ["Venusaur", "Macho",  "Nivel 32"],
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


console.log(timePokemon[0][0]);
console.log();

for (let index = 0; index < timePokemon.length; index++) {
    for (let j = 0; j < timePokemon[index].length; j++) {
        console.log(timePokemon[index][j]);
    }    
}
