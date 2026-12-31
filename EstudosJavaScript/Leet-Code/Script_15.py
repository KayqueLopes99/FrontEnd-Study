"""
344. Inverter String (Reverse String)
Dificuldade: Fácil

Enunciado:
Escreva uma função que inverta uma string.
A string de entrada é fornecida como um array de caracteres s.

Você deve modificar a própria lista (in-place),
utilizando O(1) de memória adicional.

Exemplo 1:
Entrada: s = ["h", "e", "l", "l", "o"]
Saída:  ["o", "l", "l", "e", "h"]

Exemplo 2:
Entrada: s = ["H", "a", "n", "n", "a", "h"]
Saída:  ["h", "a", "n", "n", "a", "H"]

Restrições:
- 1 <= s.length <= 10^5
- s[i] é um caractere ASCII imprimível.

Observação:
Não retorne uma nova lista.
Modifique a lista original diretamente.
"""

class Solution(object):
    def reverseString(self, s):
        """
        :type s: List[str]
        :rtype: None Do not return anything, modify s in-place instead.
        """
        inicio = 0
        fim = len(s) - 1

        while inicio < fim:
            s[inicio], s[fim] = s[fim], s[inicio]
            inicio += 1
            fim -= 1

        