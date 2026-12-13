## Arquivos em JS

> Métodos:

- `readFileSync()`: Lê o conteúdo de um arquivo de forma síncrona.
- `writeFileSync()`: Escreve dados em um arquivo de forma síncrona
- `appendFileSync()`: Adiciona dados a um arquivo existente de forma síncrona.
- `unlinkSync()`: Remove um arquivo de forma síncrona.
- `existsSync()`: Verifica se um arquivo existe de forma síncrona.
- `mkdirSync()`: Cria um diretório de forma síncrona.
- `rmdirSync()`: Remove um diretório de forma síncrona.

``` js
const fs = require('fs');

const pasta = './exemplo';
const arquivo = `${pasta}/texto.txt`;

// Cria o diretório
fs.mkdirSync(pasta);

// Cria o arquivo com conteúdo inicial
fs.writeFileSync(arquivo, 'Primeira linha\n');

// Adiciona mais conteúdo ao arquivo
fs.appendFileSync(arquivo, 'Segunda linha\n');

// Lê e exibe o conteúdo do arquivo
const conteudo = fs.readFileSync(arquivo, 'utf8');
console.log(conteudo);

// Verifica se o arquivo existe
if (fs.existsSync(arquivo)) {
  console.log('O arquivo existe!');
}

// Remove o arquivo
fs.unlinkSync(arquivo);

// Remove o diretório
fs.rmdirSync(pasta);
