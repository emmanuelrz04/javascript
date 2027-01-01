/*
A desestruturação de objetos serve para extrair propriedades de um objeto em variáveis de forma curta, sem repetir objeto.propriedade várias vezes.
*/

/*
O básico

Sem desestruturação:
*/
const usuario = {nome:"Emmanuel",idade:22,cidade:"Recife"};

const nome = usuario.nome;
const idade = usuario.idade;
const cidade = usuario.cidade;

//Com desestruturação:

const { nome: name, idade: age, cidade: city } = usuario;

console.log(name); // "Emmanuel"
console.log(age);  // 22
console.log(city); // "Recife"