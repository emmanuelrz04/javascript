

let livro = {
    titulo:"Livro A",
    autor:"Autor A",
    ano:2026
}

let retorno = Object.keys(livro).map(function(chave){
    return (chave + ": " + livro[chave])
})

console.log(retorno) //[ 'titulo: Livro A', 'autor: Autor A', 'ano: 2026' ]
