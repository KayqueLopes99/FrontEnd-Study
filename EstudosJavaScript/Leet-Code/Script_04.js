/**
 * @param {string} s
 * @return {number}

 58. Comprimento da Última Palavra

Dada uma string scomposta por palavras e espaços, retorne o comprimento da última palavra na string.

Uma palavra é um máximosubstringComposto apenas por caracteres que não sejam espaços.

 */
var lengthOfLastWord = function(s) {

    s = s.trim();
    let strings = s.split(" ");
    let ultimo = (strings[strings.length - 1]).length;

    return ultimo;
};