# PokéWater Memory

Jogo da memória temático desenvolvido com **HTML**, **CSS** e **JavaScript** puro, como entrega do desafio de projeto da **DIO** (*Criando um jogo da memória com emojis utilizando JavaScript*).

## Sobre o Projeto

Nesta versão personalizada do desafio, os emojis originais foram substituídos por **artes oficiais de 15 Pokémon do tipo Água** (apenas formas iniciais/pré-evoluções), carregadas dinamicamente a partir dos sprites da **PokéAPI**.

O tabuleiro conta com **30 cartas (15 pares)** embaralhadas a cada partida, animação de virar em 3D via CSS, visual em tons de azul com gradiente e mensagem de vitória exibida diretamente sobre o jogo ao encontrar todos os pares.

## Funcionalidades

- Tabuleiro **6×5** com 15 pares de Pokémon do tipo Água embaralhados aleatoriamente.
- Animação de giro 3D nas cartas usando `transform: rotateY` e `backface-visibility`.
- Verificação automática de pares com manutenção das cartas certas e desviramento das erradas.
- Exibição da mensagem **"Você venceu!"** ao completar todos os pares.
- Botão **RESET GAME** para reiniciar a partida.

## Tecnologias Utilizadas

- **HTML5**
- **CSS3** (Flexbox, gradientes e animações 3D)
- **JavaScript** (manipulação de DOM, eventos e lógica do jogo)
- **PokéAPI** (sprites oficiais via URL)

## Estrutura do Projeto

```text
Jogo-Da-Memoria/
├── src/
│   ├── scripts/
│   │   └── engine.js
│   └── styles/
│       ├── main.css
│       └── reset.css
└── index.html
