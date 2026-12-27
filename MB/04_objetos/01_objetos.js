

let pessoa = {
    nome:"Emmanuel",
    idade:22,
    falar: function(){
        console.log(`${this.nome} está falando`);
    }
}


pessoa.falar();