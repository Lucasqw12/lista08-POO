class Musica{
constructor(nome, duracao){
this.nome = nome
this.duracao = duracao
}
}

class Playlist{
constructor(){
this.musicas = []
}


// Adiciona música na playlist
adicionarMusica(musica){
    this.musicas.push(musica)
}

// Ordena músicas por duração (menor → maior)
ordenarPorDuracao(){

    this.musicas.sort((a, b) => a.duracao - b.duracao)

    return this.musicas
}


}

// Criando músicas
const musica1 = new Musica("Song A", 210)
const musica2 = new Musica("Song B", 180)
const musica3 = new Musica("Song C", 240)

// Criando playlist
const playlist = new Playlist()

// Adicionando músicas
playlist.adicionarMusica(musica1)
playlist.adicionarMusica(musica2)
playlist.adicionarMusica(musica3)

// Testando ordenação
console.log(playlist.ordenarPorDuracao())
