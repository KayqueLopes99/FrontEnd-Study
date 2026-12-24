const pokemons = [
  7,   // Squirtle
  54,  // Psyduck
  60,  // Poliwag
  72,  // Tentacool
  79,  // Slowpoke
  86,  // Seel
  90,  // Shellder
  98,  // Krabby
  116, // Horsea
  120, // Staryu
  129, // Magikarp
  158, // Totodile
  194, // Wooper
  258, // Mudkip
  393  // Piplup
];

let openCards = [];
const getLinkImage = (id) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

let shufflePokemon = [...pokemons, ...pokemons].sort(() => (Math.random() > 0.5) ? 2 : -1);

for (let i = 0; i < shufflePokemon.length; i++) {
  const box = document.createElement("div");
  box.className = "item";
  box.innerHTML = `<img src="${getLinkImage(shufflePokemon[i])}" alt="Pokémon ${shufflePokemon[i]}">`;
  box.onclick = handleClick;
  document.querySelector(".game").appendChild(box);
}

function handleClick() {
  if (openCards.length < 2) {
    this.classList.add("boxOpen");
    openCards.push(this);
  }

  if (openCards.length == 2) {
    setTimeout(checkMath, 500);
  }

  console.log(openCards);

}

function checkMath() {
  if (openCards[0].innerHTML === openCards[1].innerHTML) {
    openCards[0].classList.add("boxMatch");
    openCards[1].classList.add("boxMatch");
  } else {
    openCards[0].classList.remove("boxOpen");
    openCards[1].classList.remove("boxOpen");
  }

  openCards = [];

  if (document.querySelectorAll(".boxMatch").length === shufflePokemon.length) {
    const victoryMessage = document.createElement("div");
    victoryMessage.className = "victory-message";
    victoryMessage.textContent = "Você venceu!";
    document.querySelector(".game").appendChild(victoryMessage);
  }

}

