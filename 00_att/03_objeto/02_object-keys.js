/*
Agora use Object.keys + forEach para mostrar cada chave e seu valor no console.

Saída esperada:
titulo: Livro A
autor: Autor A
ano: 2026
*/

let livro = {
    titulo:"Livro A",
    autor:"Autor A",
    ano:2026
}

let resultado = Object.keys(livro).forEach(function(chave){
    console.log(chave, livro[chave]);
});