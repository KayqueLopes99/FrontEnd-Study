## Introdução

O desenvolvimento web com JavaScript envolve criar páginas e aplicações interativas para a internet. No navegador, o JavaScript pode manipular o DOM, responder a eventos e atualizar o conteúdo sem recarregar a página. Também pode ser usado no servidor, com ambientes como Node.js, para criar APIs e lidar com dados.

Em geral, HTML define a estrutura da página, CSS cuida da aparência e JavaScript adiciona comportamento. 

### Subir site
- npm install -g http-server
- http-server ./ -> presta em tudo.

### Protocolo cliente servidor

O protocolo cliente-servidor descreve como um cliente, como o navegador, se comunica com um servidor pela rede. O cliente faz uma solicitação (*request*) e o servidor a processa e envia uma resposta (*response*).

Na Web, essa comunicação geralmente usa HTTP ou sua versão segura, HTTPS:

1. Você acessa um endereço no navegador.
2. O navegador envia uma requisição HTTP/HTTPS ao servidor, indicando o recurso desejado (por exemplo, uma página ou uma API).
3. O servidor recebe a requisição, processa-a e devolve uma resposta, que pode conter HTML, CSS, JavaScript ou dados.
4. O navegador interpreta a resposta e exibe ou atualiza a página.

O HTTP define como as mensagens são organizadas; o HTTPS também protege a comunicação com criptografia. O cliente e o servidor podem trocar várias requisições e respostas durante o uso de um site.

![Diagrama do modelo cliente-servidor](https://upload.wikimedia.org/wikipedia/commons/c/c9/Client-server-model.svg)

> HTTP (S) - s -> security.


### Http:
- é um protocolo cliente-servidor.
- Url: composta por ip / path = caminho de identificação do recurso.
- IP: convertido pelo dns. 
- Tipos de solicotação: GET (buscar e obter) | PUT (atualizar) | POST (inserir) | DELETE (deletar)
- Query String vem depois do ? e uma estrutura de chave valor ou no path params. (Formas de passar parametros).

- Headers: áreas de dados de transmissão, normalmento descrever a / configuração da requisição. 
- O que é aceito, imgs e etcs

Request Headers: configuração

Reponde Headers: configuração

- Body: é o bloco de dados enviado na requisição ou devolvido na resposta

- Status Code: é um número de 3 dígitos que o servidor devolve na resposta para dizer o que aconteceu com a sua requisição