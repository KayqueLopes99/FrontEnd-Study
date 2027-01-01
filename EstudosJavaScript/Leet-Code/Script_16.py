"""
118. Triângulo de Pascal

Retorne o primeiro elemento numRowsdo triângulo de Pascal .

No triângulo de Pascal , cada número é a soma dos dois números diretamente acima dele, e o primeiro e o último número de cada linha devem ser iguais a 1, como mostrado abaixo:
"""
class Solution(object):
    def generate(self, numRows):
        """
        :type numRows: int
        :rtype: List[List[int]]
        """
        
        initionalList = []

        for i in range(1, numRows + 1):
            lista = [1] * i

            if i > 2:
                for j in range(1, i - 1):
                    anterior = initionalList[i - 2] 
                    lista[j] = anterior[j-1] + anterior[j]

            initionalList.append(lista)
        
        return initionalList