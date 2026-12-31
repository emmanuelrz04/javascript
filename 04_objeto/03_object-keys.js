/*
O Object.keys() serve para pegar apenas os nomes das propriedades (as chaves) de um objeto e devolver isso como um array de strings.
*/

let pessoa = {
    nome:"Emmanuel",
    idade:22,
    cidade:"Recife"
}

let chaves = Object.keys(pessoa)

console.log(chaves) // 'nome', 'idade', 'cidade

/*
DETALHE:

O objeto em si não tem map, filter ou forEach. Então, se você quiser percorrer as propriedades de um objeto, precisa primeiro transformar em array. É aí que entra o Object.keys().
*/

Object.keys(pessoa).forEach(function(chave){
    console.log(chave)
})