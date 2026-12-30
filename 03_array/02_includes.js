/*
O QUE O INCLUDES FAZ? 

Pergunta que ele responde: "esse item existe no array?"
Retorna: true ou false.
*/
let lista = ["Emmanuel","Araujo","Leo","Luana"];


let procurar = lista.includes("Emmanuel");
console.log(procurar); // TRUE

//USANDO EM CONDIÇÕES:

if(lista.includes("Emmanuel") === true){
    console.log("Emmanuel está na lista")
}
else{
    console.log("Emmanuel não está na lista");
}

