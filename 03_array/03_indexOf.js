/*
PARA QUE SERVE?

Pergunta que ele responde: "em qual posição está esse item?"
Retorna: o índice (posição) do primeiro item encontrado, ou -1 se não existir.
*/

let lista = ["Emmanuel","Lucas","João","Bernardo"];

let valor = lista.indexOf("João");
console.log(valor); //INDICE 2

/*
Quando usar: quando você precisa saber onde o item está (para remover, substituir, ou verificar posição). Também serve como teste de existência (if (arr.indexOf(x) !== -1)), mas para isso o includes é mais legível.
*/
