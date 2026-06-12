class Livro {
    constructor(titulo, autor, ano){
        this.titulo = titulo
        this.autor = autor
        this.ano = ano
    }
}
class Biblioteca{
    constructor(){
       this.livros = [] 
    }
    adicionarLivro(livro){
        this.livros.push(livro)
    }
    buscarPorAutor(nome){
        return this.livros.filter((livro) =>  nome === livro.autor)

    }
}

const livro1 = new Livro("Principe Cruel", "Black Hole", 2020)
const livro2 = new Livro("Titanic", "Iceberg", 1999)
const livro3 = new Livro("Pantera Negra", "Marvel", 2022)

const biblioteca = new Biblioteca()

biblioteca.adicionarLivro(livro1)
biblioteca.adicionarLivro(livro2)
biblioteca.adicionarLivro(livro3)

console.log(biblioteca.buscarPorAutor("Black Hole"))