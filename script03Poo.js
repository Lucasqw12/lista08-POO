class Personagem{

// Constructor recebe os dados iniciais do personagem
constructor(nome, vida, ataque){

    // Salva o nome no objeto criado
    this.nome = nome

    // Salva a quantidade de vida do personagem
    this.vida = vida

    // Salva o valor de ataque/dano
    this.ataque = ataque
}

// Método responsável por atacar outro personagem
atacar(inimigo){

    // Diminui a vida do inimigo
    // usando o valor de ataque do personagem atual
    inimigo.vida -= this.ataque

    // Retorna uma mensagem mostrando o ataque realizado
    return `${this.nome} atacou ${inimigo.nome} e causou ${this.ataque} de dano`
}


}

// Criação do primeiro personagem
const personagem1 = new Personagem("Hulk", 1500, 200)

// Criação do segundo personagem
const personagem2 = new Personagem("Homem de Ferro", 1000, 150)

// Hulk ataca o Homem de Ferro
console.log(personagem1.atacar(personagem2))

// Mostra a vida restante do Homem de Ferro
console.log(personagem2.vida)
