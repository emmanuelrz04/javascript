

function criarContador(){
    let valor = 0;

    return function(){
        valor++;
        return valor;
    }
}

let contador = criarContador();

console.log(contador());
console.log(contador());
