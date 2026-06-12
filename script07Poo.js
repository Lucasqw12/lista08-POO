class Contato{
constructor(nome, telefone){
this.nome = nome
this.telefone = telefone
}
}

class Agenda{
constructor(){
this.contatos = []
}


// Adiciona um contato no array
adicionarContato(contato){
    this.contatos.push(contato)
}

// Remove contato pelo nome
excluirContato(nome){

    this.contatos = this.contatos.filter(
        (contato) => contato.nome !== nome
    )

    return `Contato ${nome} removido com sucesso`
}


}

// Criando contatos
const contato1 = new Contato("Gabriel", "1199999-9999")
const contato2 = new Contato("Jailson", "1188888-8888")
const contato3 = new Contato("Carlos", "1177777-7777")

// Criando agenda
const agenda = new Agenda()

// Adicionando contatos
agenda.adicionarContato(contato1)
agenda.adicionarContato(contato2)
agenda.adicionarContato(contato3)

// Mostra contatos antes da exclusão
console.log(agenda.contatos)

// Excluindo contato
console.log(agenda.excluirContato("Jailson"))

// Mostra contatos após exclusão
console.log(agenda.contatos)
