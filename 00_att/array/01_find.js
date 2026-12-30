

let usuarios = [
    {id:1,nome:"Emmanuel",idade:22,email:"Emmanuel@gmail.com"},
    {id:2,nome:"Clara",idade:26,email:"Clara@gmail.com"}
]

let search = usuarios.find(function(u){
    return u.id === 2; //PROCURA O ID NA LISTA DE OBJETOS
})

console.log(search) // RETORNA OS DADOS DE EMMANUEL