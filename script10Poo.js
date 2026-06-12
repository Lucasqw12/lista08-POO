class Elevador{
constructor(totalAndares, capacidade){
this.andarAtual = 0
this.totalAndares = totalAndares
this.capacidade = capacidade
this.pessoas = 0
}


// Entra uma pessoa no elevador
entrar(){

    // Verifica se ainda há espaço
    if(this.pessoas >= this.capacidade){
        return "Elevador lotado"
    }

    this.pessoas++
    return `Uma pessoa entrou. Total: ${this.pessoas}`
}

// Sobe um andar
subir(){

    // Verifica se ainda não chegou no último andar
    if(this.andarAtual >= this.totalAndares){
        return "Já está no último andar"
    }

    this.andarAtual++
    return `Subindo... Andar atual: ${this.andarAtual}`
}

// Desce um andar
descer(){

    // Verifica se já está no térreo
    if(this.andarAtual <= 0){
        return "Já está no térreo"
    }

    this.andarAtual--
    return `Descendo... Andar atual: ${this.andarAtual}`
}


}

// Criando elevador
const elevador = new Elevador(5, 3)

// Testes
console.log(elevador.entrar())
console.log(elevador.entrar())
console.log(elevador.entrar())
console.log(elevador.entrar()) // deve dar lotado
console.log(elevador.subir())
console.log(elevador.subir())
console.log(elevador.descer())

console.log(elevador)
