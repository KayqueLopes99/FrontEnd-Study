| Método | Descrição |
|---|---|
| toString() | Converte um array em uma string separada por vírgulas. |
| join() | Combina todos os elementos do array em uma string. |
| concat() | Combina dois arrays ou adiciona mais itens em um array e retorna um novo array. |
| push() | Adiciona itens ao final de um array e altera o array original. |
| pop() | Remove o último item de um array e o retorna. |
| shift() | Remove o primeiro item de um array e o retorna. |
| unshift() | Adiciona itens ao início de um array e altera o array original. |
| splice() | Altera um array adicionando, removendo e inserindo elementos. |
| slice() | Copia uma parte dada de um array e retorna a parte copiada como um novo array. Não altera o array original. |
| split() | Divide uma string em substrings e as retorna como um array. |
| indexOf() | Procura por um item em um array e retorna o índice onde o item foi encontrado. Do contrário, retorna -1. |
| lastIndexOf() | Procura por um item da direita para a esquerda e retorna o último índice onde o item foi encontrado. |
| filter() | Cria um array se os itens do array passarem por um teste condicional. |
| map() | Cria um array manipulando os valores do array. |
| reduce() | Calcula um único valor com base em um array. |
| forEach() | Itera por um array, aplicando uma função em todos os itens desse array. |
| every() | Verifica se todos os itens em um array passam em um teste condicional específico e retorna true se passarem, ou false se não passarem. |
| some() | Verifica se um ou alguns dos itens em um array passam em um teste condicional específico e retorna true se passarem, ou false se não passarem. |
| includes() | Verifica se um array contém um item determinado. |

## `reduce()`

O método `reduce()` percorre um array e transforma todos os seus elementos em um único valor. Esse valor pode ser um número, uma string, um objeto ou outro array.

A função de callback recebe quatro parâmetros:

- `acumulador`: guarda o resultado parcial da operação.
- `valorAtual`: é o elemento que está sendo processado.
- `indice`: posição do elemento atual no array.
- `array`: o array original.

A sintaxe básica é:

```js
array.reduce((acumulador, valorAtual) => {
  return novoValorAcumulado;
}, valorInicial);
```

O `valorInicial` é opcional, mas é recomendado informá-lo. Ele define o valor inicial do acumulador.

### Exemplo 1: somando números

```js
const numeros = [10, 20, 30];

const soma = numeros.reduce((acumulador, valorAtual) => {
  return acumulador + valorAtual;
}, 0);

console.log(soma); // 60
```

Neste exemplo, o acumulador começa em `0`. Em cada interação, o valor atual é somado ao acumulador:

1. `0 + 10` resulta em `10`.
2. `10 + 20` resulta em `30`.
3. `30 + 30` resulta em `60`.

### Exemplo 2: contando elementos

```js
const frutas = ["maçã", "banana", "maçã", "laranja", "banana", "maçã"];

const quantidadePorFruta = frutas.reduce((contador, fruta) => {
  contador[fruta] = (contador[fruta] || 0) + 1;
   return contador; 
   }, {});

console.log(quantidadePorFruta);
// { maçã: 3, banana: 2, laranja: 1 }
```

Aqui, o acumulador é um objeto. A cada elemento, o programa verifica se a fruta já existe no objeto e aumenta sua quantidade.

### Exemplo 3: criando um novo array

```js
const numeros = [1, 2, 3, 4];

const pares = numeros.reduce((resultado, numero) => {
  if (numero % 2 === 0) {
    resultado.push(numero);
  }

  return resultado;
}, []);

console.log(pares); // [2, 4]
```

Nesse caso, o acumulador começa como um array vazio. Apenas os números pares são adicionados a ele.

## `forEach()`

O método `forEach()` executa uma função para cada elemento do array. Ele é usado quando queremos realizar uma ação para cada item, mas não precisamos criar um novo array.

A função de callback pode receber três parâmetros:

- `valorAtual`: elemento que está sendo processado.
- `indice`: posição do elemento atual no array.
- `array`: o array original.

A sintaxe básica é:

```js
array.forEach((valorAtual, indice, array) => {
  // ação realizada para cada elemento
});
```

### Exemplo 1: exibindo cada elemento

```js
const nomes = ["Ana", "Bruno", "Carla"];

nomes.forEach((nome) => {
  console.log(`Olá, ${nome}!`);
});

// Olá, Ana!
// Olá, Bruno!
// Olá, Carla!
```

### Exemplo 2: usando o índice

```js
const frutas = ["maçã", "banana", "laranja"];

frutas.forEach((fruta, indice) => {
  console.log(`${indice}: ${fruta}`);
});

// 0: maçã
// 1: banana
// 2: laranja
```

### Exemplo 3: preenchendo outro array

```js
const numeros = [1, 2, 3, 4];
const dobrados = [];

numeros.forEach((numero) => {
  dobrados.push(numero * 2);
});

console.log(dobrados); // [2, 4, 6, 8]
```

## Diferença principal entre `reduce()` e `forEach()`

- `reduce()` retorna um único valor acumulado. É indicado quando o resultado final depende de todos os elementos.
- `forEach()` não retorna um novo valor útil — seu retorno é `undefined`. É indicado para executar ações, como exibir dados ou alterar outro array.

Os dois métodos percorrem o array, mas `reduce()` é usado para combinar os elementos em um resultado, enquanto `forEach()` é usado para executar uma ação para cada elemento.