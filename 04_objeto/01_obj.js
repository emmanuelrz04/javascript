
let usuarios = [
    {
        nome:"Emmanuel",
        idade:22,
        falar: function(){
            console.log(`${this.nome} está falando`)
        }
    }
]

usuarios[0].falar()