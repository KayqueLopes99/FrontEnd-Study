







// const pessoa = {
//     "id": 1,
//     "nome": "João Pedro Silva",
//     "idade": 25,
//     "dataNascimento": "2001-05-15",
//     "email": "joao.silva@email.com",
//     "telefone": "(84) 99999-1234",
//     "profissao": "Desenvolvedor de Software",
//     "endereco": {
//         "rua": "Rua das Flores",
//         "numero": 150,
//         "complemento": "Apartamento 202",
//         "bairro": "Centro",
//         "cidade": "Mossoró",
//         "estado": "Rio Grande do Norte",
//         "siglaEstado": "RN",
//         "cep": "59600-000",
//         "pais": "Brasil"
//     },
//     "documentos": {
//         "cpf": "123.456.789-00",
//         "rg": "2.345.678"
//     },
//     "hobbies": [
//         "Programação",
//         "Leitura",
//         "Academia",
//         "Jogos"
//     ],
//     "ativo": true,
// };

// // Elvis Operator - ? - Proteção de erros de entrada.
// console.log(pessoa.endereco.bairro?.nome);

// // Dinamicidade e desutrutuação
// // novo nome --> nome: nomeCliente.
// //  altura = "Não informado" --> Valor padrão.
// // ...resto} --> acumular restante das variaveis.

// let {nome: nomeCliente, idade, endereco, altura = "Não informado", ...resto} = pessoa;

// //console.log(resto);


// const valores = Object.values(pessoa);
// console.log(valores);


// const chaves = Object.keys(pessoa);
// console.log(valores);










// console.log(pessoa.endereco.cidade);
// console.log(pessoa.endereco["cidade"]);


// let leao = {};

// leao.peso = "50kg";
// leao.altura = "90cm"
// console.log(leao);

// leao.peso = "60kg";
// console.log(leao);

// delete leao.peso;
// console.log(leao);


const fatura =  {
    "cliente": {
        "id": 2020,
            "nome": "Maria Aparecida"
    },
    "pagamentos": [
        {
            "id": 123,
            "descricacao": "Compra do livro Cangaceiro JavaScript",
            "valor": 50.5
        },
        {
            "id": 124,
            "descricacao": "Mensalidade escolar",
            "valor": 1500
        }
    ]
}

// JavaScript 

const faturaJSON = JSON.stringify(fatura); // Transforma o objeto literal em JSON 
const novamenteObjFatura = JSON.parse(faturaJSON); // Transforma o JSON em objeto 


console.log(faturaJSON);
console.log(novamenteObjFatura);

