/*
O spread "espalha" as propriedades de um objeto dentro de outro objeto novo.
*/

//Copiar um objeto

let usuario = {nome:"Emmanuel",idade:22}

let copia = {...usuario}

console.log("Copiando um objeto:")
console.log(copia); //{ nome: 'Emmanuel', idade: 22 }

console.log("----------")

//Adicionar ou sobrescrever propriedades

let usuario2 = {nome:"Emmanuel",idade:22}

let atualizado = {...usuario, idade:28}

console.log("Adicionar ou sobrescrever propriedades:")
console.log(usuario2); //nome: 'Emmanuel', idade: 22
console.log(atualizado); //nome: 'Emmanuel', idade: 28

console.log("----------")

//Juntar objetos

let dadosPessoais = {nome:"Emmanuel",idade:22}
let dadosContato = {email:"Emmanuel@gmail.com",telefone:1234}

let usuarioCompleto = {...dadosPessoais, ...dadosContato}

console.log("Juntando objetos:")
console.log(usuarioCompleto)