/*
findIndex(callback) — Encontrar a POSIÇÃO do item

O findIndex funciona igual ao find, mas em vez de retornar o objeto, ele retorna o índice (posição) do primeiro item que passar na condição. Se não encontrar nenhum, retorna -1.
*/

let usuarios = [
    {id:1, nome: "Emmanuel",idade:22},
    {id:2, nome: "Luciana",idade:26},
    {id:3, nome: "Ares", idade:30}
]

let user = usuarios.findIndex(function(u){
    return u.id === 3; // 2
})

console.log(user);