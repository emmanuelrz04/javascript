
let usuarios = [
    {nome:"Emmanuel",idade:22},
    {nome:"Lucas",idade:28},
    {nome:"Amanda",idade:26}
]

usuarios.splice(3, 0, { nome: "Carlos", idade: 30 });
console.log(usuarios)