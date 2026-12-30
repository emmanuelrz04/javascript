/*
O filter() funciona assim: ele percorre o array, executa uma função de teste (callback) para cada item, e retorna um novo array apenas com os itens em que essa função retornou true.
*/

let lista = [
    {id:1, nome:"Emmanuel"},
    {id:2, nome:"Lucas"},
    {id:3, nome:"Clara"}
]

let filtrados = lista.filter(function(u){
    return u.id == 3;
})

console.log(filtrados)