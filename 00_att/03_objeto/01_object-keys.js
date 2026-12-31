/*
Crie um objeto chamado livro com as propriedades:

titulo

autor

ano

Depois, use Object.keys() para pegar as chaves desse objeto e:

Mostre o array de chaves no console.

Mostre quantas propriedades o objeto tem (usando .length no resultado do Object.keys).
*/

let livro = {
    titulo:"Livro A",
    autor:"Autor A",
    ano:2026
}

let livros = Object.keys(livro)

console.log(livros, livros.length)