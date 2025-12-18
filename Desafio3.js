class Heroi{
  constructor(nome, idade, tipo){
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
  }

  atacar(){
    const tipoHeroi = {
      "mago":"usou magia",
      "guerreiro": "usou espada",
      "monge": "usou artes marciais",
      "ninja": "usou shurikens" 
    }
    const ataqueUsado = tipoHeroi[this.tipo]
    console.log(`o ${this.tipo} atacou ${ataqueUsado}`)
  }
}

let heroi = new Heroi("Izaque", 22, "guerreiro")
heroi.atacar()
