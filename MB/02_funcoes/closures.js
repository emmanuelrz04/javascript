
function mostrarContador(){
    let contador = 0; //privado

    return function(){
        contador ++;
        return contador;
    }
}

let variavel = mostrarContador();

console.log(variavel());
console.log(variavel());
/* INPUT DESEJADO: 1 2 */
