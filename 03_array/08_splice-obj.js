/*
OBJETIVO: ADICIONAR MAIS UM OBJETO A LISTA DE ARRAYS DE USUÁRIOS
*/

let usuarios = [
    {id:1,nome:"Emmanuel",idade:22}
]

function adicionarUsuarios(id,nome,idade){ //ADICIONANDO USUÁRIOS
    usuarios.splice(usuarios.length,0,{id:id,nome:nome,idade:idade})
}

adicionarUsuarios(2,"Carla",29)
adicionarUsuarios(3,"Marcão",30)
console.log(usuarios)