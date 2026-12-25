function tabuada(numero, operacao) {
    while (true) {
        const operacoes = ["+", "-", "*", "/"];

        if (!operacoes.includes(operacao)) {
           console.log("Operação invalida");
        }
        console.log("-"*20);
        
        for (let i = 1; i <= 10; i++) {
            let resultado;

            switch (operacao) {
                case "+":
                    resultado = numero + i;
                    break;
                case "-":
                    resultado = numero - i;
                    break;
                case "*":
                    resultado = numero * i;
                    break;
                case "/":
                    resultado = numero / i;
                    break;
            }

            console.log(`${numero} ${operacao} ${i} = ${resultado}`);
        }
        console.log("-"*20);
    }
}

tabuada(1, "+");