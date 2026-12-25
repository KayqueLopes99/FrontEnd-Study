## Objetos 

Em JavaScript, um **objeto** agrupa informações e ações relacionadas. As informações são armazenadas em **propriedades** (pares de chave e valor), e as ações são definidas por **métodos** (funções associadas ao objeto).

### Objetos

Um objeto pode ser criado diretamente com a notação literal `{}`:

```js
const pessoa = {
	nome: "Ana",
	idade: 28,
	apresentar() {
		return `Olá, meu nome é ${this.nome}.`;
	},
};

console.log(pessoa.nome); // Ana
console.log(pessoa.apresentar()); // Olá, meu nome é Ana.
```

A sintaxe `objeto.propriedade` acessa uma propriedade. Dentro de um método, `this` referencia o objeto que está executando esse método.

### Classes

Uma **classe** é um modelo usado para criar objetos com estrutura e comportamentos semelhantes. O método especial `constructor` recebe os valores iniciais; `new` cria uma nova instância da classe.

```js
class Pessoa {
    nome;
    idade;

	constructor(nome, idade) {
		this.nome = nome;
		this.idade = idade;
	}

	get resumo() {
		return `${this.nome}, ${this.idade} anos`;
	}

	set novoNome(nome) {
		this.nome = nome;
	}

	apresentar() {
		return `Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`;
	}

	toString() {
		return this.apresentar();
	}
}

const pessoa1 = new Pessoa("Ana", 28);
console.log(pessoa1.apresentar());
console.log(pessoa1.resumo); // Ana, 28 anos (getter, sem parênteses)
pessoa1.novoNome = "Beatriz"; // setter, usado como atribuição
console.log(pessoa1.toString()); // Olá, meu nome é Beatriz e tenho 28 anos.
```

`get` define um getter, acessado como uma propriedade; `set` define um setter, acionado ao atribuir um valor. `toString()` retorna uma representação textual do objeto e pode ser sobrescrito na classe.

### Sintaxe geral

```js
class NomeDaClasse {
	constructor(parametro) {
		this.propriedade = parametro;
	}

	nomeDoMetodo() {
		// Instruções do método
	}
}

const instancia = new NomeDaClasse("valor");
instancia.nomeDoMetodo();
```

Use objetos para representar entidades e classes quando precisar criar várias instâncias com propriedades e métodos em comum. Getters e setters permitem controlar o acesso às propriedades, e `toString()` define como o objeto será representado como texto.

### modificadores de acesso

Em JavaScript, os membros de uma classe são públicos por padrão. Campos privados são declarados com `#` e só podem ser acessados dentro da própria classe. Não há um modificador `protected` nativo; o prefixo `_` é apenas uma convenção para indicar que um membro deve ser tratado como interno.

```js
class Conta {
	#saldo = 0;

	constructor(agencia) {
		this._agencia = agencia; // convenção: uso interno
	}

	depositar(valor) {
		this.#saldo += valor;
	}

	consultarSaldo() {
		return this.#saldo;
	}
}

const conta = new Conta("0001");
conta.depositar(100);
console.log(conta.consultarSaldo()); // 100
// conta.#saldo; // erro: campo privado inacessível fora da classe
```