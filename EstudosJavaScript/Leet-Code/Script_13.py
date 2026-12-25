"""
412. Fizz Buzz
Dado um número inteiro n, retorne um array de strings answer( indexado a partir de 1 ) onde :

answer[i] == "FizzBuzz"se ifor divisível por 3e 5.
answer[i] == "Fizz"se ifor divisível por 3.
answer[i] == "Buzz"se ifor divisível por 5.
answer[i] == i(como uma string) se nenhuma das condições acima for verdadeira.

"""

class Solution(object):
    def fizzBuzz(self, n):

        """
        :type n: int
        :rtype: List[str]
        """
        answer = []

        for i in range(1, n + 1):
           if i % 3 == 0 and i % 5 == 0: 
            answer.append("FizzBuzz")
           elif i % 3 == 0: 
            answer.append("Fizz")
           elif i % 5 == 0: 
            answer.append("Buzz")
           else: 
            answer.append(str(i) )

        return answer