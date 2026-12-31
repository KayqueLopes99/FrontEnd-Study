# Yu-Gi-Oh! Jo-ken-po
 
Jogo de cartas para navegador inspirado em Yu-Gi-Oh!, com as regras de pedra, papel e tesoura. Desenvolvido com HTML, CSS e JavaScript como desafio de projeto da [DIO](https://www.dio.me/).
 

 
## Como jogar
 
1. Passe o mouse sobre uma das suas cartas para ver a ilustração, o nome e o tipo.
2. Clique na carta para duelar contra uma carta sorteada para o computador.
3. Veja o resultado (**WIN**, **LOSE** ou **DRAW**) e o placar.
4. Clique no botão do resultado para começar uma nova rodada.
 
| Tipo | Vence | Perde para |
|---|---|---|
| Paper | Rock | Scissors |
| Rock | Scissors | Paper |
| Scissors | Paper | Rock |
 
Cartas do mesmo tipo empatam. Os tipos foram definidos para este jogo e não seguem as regras oficiais de Yu-Gi-Oh!.
 
## Funcionalidades
 
- 30 cartas, com 5 sorteadas para cada lado.
- Pré-visualização da carta e animação ao passar o mouse.
- Placar de vitórias e derrotas.
- Música de fundo (começa no primeiro clique) e sons de vitória e derrota.
- Vídeo de fundo e cursor personalizado.
 
## Tecnologias
 
- HTML5
- CSS3
- JavaScript (módulos ES)
 
## Estrutura
 
```
Yu-Gi-Oh/
├── index.html
└── src/
    ├── assets/     # imagens, áudios, vídeo, cursores e favicon
    ├── scripts/    # engine.js (jogo) e cards.js (dados das cartas)
    └── styles/     # arquivos CSS
```
 
## Como executar

 
```bash
http-server ./
```
 
 
## Créditos
 
Ilustrações das cartas obtidas pela [API do YGOPRODeck](https://ygoprodeck.com/api-guide/). Yu-Gi-Oh! e seus personagens pertencem aos respectivos detentores dos direitos. Projeto apenas para estudo.
 
 