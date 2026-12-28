
const historico = [];

function salvarAcao(acao) {
  historico.push(acao); // adiciona uma ação no final
}

function desfazer() {
  return historico.pop(); // remove e retorna a última ação
}

salvarAcao("Lavar a louça");
salvarAcao("Estudar programação");

console.log(historico)