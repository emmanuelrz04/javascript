/*
O includes() serve para verificar se um item existe dentro de um array (ou string) e retorna true ou false.
*/

let nomes = ["Emmanuel","Ricardo","Ana"];

//ELE PROCURA PELO ELEMENTO DO ARRAY
if(nomes.includes("Emmanuel") == true){
    console.log("É real");
}
else{
    console.log("Não é real");
}