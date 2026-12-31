/*
O map() serve para transformar cada item de um array e retornar um novo array do mesmo tamanho — sem alterar o original.

Ele responde à pergunta: "o que eu quero que cada item se torne?"
*/

let usuarios = [
    {id:1,nome:"Emmanuel",idade:22},
    {id:2,nome:"Julia",idade:24}
]

let nomes = usuarios.map(function(valor){
    return valor.nome // Emmanuel, Julia
})

console.log(`Os resultados do metodo map foram: ${nomes}`) // Emmanuel, Julia

console.log("----------");

//DIFERENÇAS ENTRE FIND, FILTER E MAP

//1. find — achar o primeiro item que passa na condição

/*
Retorna: o objeto (ou undefined se não achar).
Para no primeiro que encontra.
Use quando: você quer um item específico (ex.: usuário por id, produto por código).
*/

const lista1 = [
    {id:1,nome:"Emmanuel",idade:22},
    {id:2,nome:"Ronaldo",idade:21},
    {id:3,nome:"Reginaldo",idade:40}
]

let find = lista1.find(function(valor){
    return valor.id === 3;
})

console.log(find) // id:3, nome: "Reginaldo, idade: 40"

console.log("----------")

//2. filter — pegar todos os itens que passam na condição
/*
Retorna: um novo array com todos os que passaram (ou [] se nenhum).
Percorre até o fim (não para no primeiro).
Use quando: você quer uma lista de resultados (ex.: todos os usuários ativos, todos os produtos em estoque).
*/
let lista2 = [
    {id:1,nome:"Emmanuel",idade:22},
    {id:2,nome:"Ronaldo",idade:21},
    {id:3,nome:"Reginaldo",idade:40}
]

let filtrados = lista2.filter(function(valor){
    return valor.id === 2;
})

console.log(filtrados)