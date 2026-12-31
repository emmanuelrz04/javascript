
let usuarios = [
    {nome:"Emmanuel",idade:22}
]

const nomes = usuarios.map(u => u.nome); //COM ARROW FUNCTION
//console.log(nomes) 

let numes = usuarios.map(function(u){ //COM FUNÇÃO ANÔNIMA
    return u.nome // ['Emmanuel']
})

console.log(numes)
/*
let users = [
    {id:1,name:"Emmanuel",age:22},
    {id:2,name:"Lucia",age:38},
    {id:3,name:"Marcos",age:27}
]

const names = users.map(u => u.id === 2);
*/