/*
2. Object.entries(obj) — pega chave e valor juntos
*/

let livro = {
    titulo:"Autor A",
    autor:"Autor A",
    ano:2026
}

let valor = Object.entries(livro);
console.log(valor) //[ [ 'titulo', 'Autor A' ], [ 'autor', 'Autor A' ], [ 'ano', 2026 ] ]
