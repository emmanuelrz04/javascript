/*
O QUE É MUTAÇÃO?

Mutação é alterar um objeto ou array diretamente, no lugar — em vez de criar uma cópia nova com as mudanças.
*/

let usuarios = [
  { id: 1, nome: "Emmanuel" },
  { id: 2, nome: "Lenora" }
];

// POST — adicionar (mutação com push)
usuarios.push({ id: 3, nome: "Carlos" });

// PUT — atualizar (mutação direta)
const indice = usuarios.findIndex(u => u.id === 2);
usuarios[indice] = { id: 2, nome: "Lenora Silva" };

// DELETE — remover (pode usar splice ou filter)
usuarios.splice(indice, 1);
// ou imutável: usuarios = usuarios.filter(u => u.id !== 2);