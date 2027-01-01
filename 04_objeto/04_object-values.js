/*
1. Object.values(obj) — pega só os valores
*/

let livro = {
    titulo:"Livro A",
    autor:"Autor A",
    ano:2026
}

let valors = Object.keys(livro);
console.log(valors) // 'titulo', 'autor', 'ano'

let valores = Object.values(livro); 
console.log(valores) //'Livro A', 'Autor A', 2026