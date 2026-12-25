function tabuada(numero, operacao) {
    
        const operacoes = ["+", "-", "*", "/"];

        if (!operacoes.includes(operacao)) {
           console.log("Operação invalida");
        }
        console.log(`------- Tabuada do ${numero} - operação [${operacao}] --------`);
        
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
        console.log("---------------");
    
}

tabuada(1, "+");