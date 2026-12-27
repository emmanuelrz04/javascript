//UMA FUNÇÃO QUE NÃO TOCA NO ESCOPO GLOBAL
//ELA SE ACIONA SOZINHA
(function(){
    const nome = 'emmanuel';
    console.log(nome);
})();

const nome = 'luiz';

console.log(nome);