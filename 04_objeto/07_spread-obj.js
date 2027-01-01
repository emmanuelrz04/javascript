/*
O spread "espalha" as propriedades de um objeto dentro de outro objeto novo.
*/

//Copiar um objeto

let usuario = {nome:"Emmanuel",idade:22}

let copia = {...usuario}

console.log(copia); //{ nome: 'Emmanuel', idade: 22 }

//Adicionar ou sobrescrever propriedades

let usuario2 = {nome:"Emmanuel",idade:22}