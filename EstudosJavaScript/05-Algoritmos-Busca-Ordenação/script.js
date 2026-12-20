function linearSearch(array, target) {
    for (let index = 0; index < array.length; index++) {
        if (array[index] === target) {
            return index;
        }
    }

    return -1;

}

function binarySearch(array, target) {
    // ordenar array caso não esteja ordenado
    let esquerda = 0;
    let direita = array.length - 1;
    

    while (esquerda <= direita) {
        let meio = Math.floor((esquerda + direita) / 2);

        if(meio === target){
            return meio;
        } else if (array[meio] < target){
            esquerda = meio + 1;
        } else {
             direita = meio - 1;
        }    
    }

    return -1;

}

const array = [1, 2, 3, 4, 5, 6, 7, 8];
const target = 7;

const linearIndex = linearSearch(array, target);
const binaryIndex = binarySearch(array, target);

console.log(`Busca linear - Achou o elemento no index ${linearIndex}`);
console.log(`Busca binária - Achou o elemento no index ${binaryIndex}`);