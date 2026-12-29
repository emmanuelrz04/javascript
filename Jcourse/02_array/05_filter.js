//UMA FORMA DE USAR O FILTER
//Retorne os números maiores que 10
const numeros = [5,50,80,1,2,3,5,8,7,11,15,22,27];

function callbackFilter(valor){
    return valor > 10;
}

const numerosFiltrados = numeros.filter(callbackFilter);
console.log(numerosFiltrados)

//OUTRA FORMA DE USAR O FILTER

let valores = [5,50,80,1,2,3,5,8,7,11,15,22,27]

let numerosEscolhidos = numeros.filter(function(valor){
    return valor < 10;
})

console.log(numerosEscolhidos);

//OUTRA FORMA DE FAZER COM ARROW FUNCTION

let va = [5,50,80,1,2,3,5,8,7,11,15,22,27];

let escolhidos = va.filter((valor) =>{
    return valor < 10;
})

console.log(escolhidos);