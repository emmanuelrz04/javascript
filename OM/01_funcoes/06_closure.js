

function criarContador(){
    let contador = 0;

    return function(){
        return contador++;
    }
}


let obj = criarContador();

console.log(obj());
console.log(obj());