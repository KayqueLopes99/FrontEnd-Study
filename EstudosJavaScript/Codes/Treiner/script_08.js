/*
	3) Elabore um algoritmo que calcule o que deve ser pago por um produto, considerando o preço normal de etiqueta e a escolha da condição de pagamento.
	Utilize os códigos da tabela a seguir para ler qual a condição de pagamento escolhida e efetuar o cálculo adequado.

	Código Condição de pagamento:
	- À vista Débito, recebe 10% de desconto;
	- À vista no Dinheiro ou PIX, recebe 15% de desconto;
	- Em duas vezes, preço normal de etiqueta sem juros;
	- Acima de duas vezes, preço normal de etiqueta mais juros de 10%;
*/

const precoEtiqueta = 100;
const condicaoPagamento = "debito".toLowerCase();
let total;

if (condicaoPagamento === "debito") {
	total = precoEtiqueta * 0.9;
} else if (condicaoPagamento === "dinheiro" || condicaoPagamento === "pix") {
	total = precoEtiqueta * 0.85;
} else if (condicaoPagamento === "parcelado em duas vezes") {
	total = precoEtiqueta;
} else if (condicaoPagamento === "parcelado acima de duas vezes") {
	total = precoEtiqueta * 1.1;
} else {
	throw new Error("Condição de pagamento inválida.");
}

console.log(`Total a pagar: R$ ${total.toFixed(2)}`);


