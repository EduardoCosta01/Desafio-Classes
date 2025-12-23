// 1. Definição da Classe
class Heroi {
    // O Construtor define as propriedades do objeto
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // O Método atacar define o comportamento
    atacar() {
        let ataque;

        // Estrutura de decisão para definir o tipo de ataque
        // Poderia usar if/else, mas o switch é muito limpo para esses casos
        switch (this.tipo) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "um ataque desconhecido";
        }

        // Saída da mensagem final
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// --- TESTANDO O CÓDIGO ---

// Criando objetos (Instanciando a classe)
const heroi1 = new Heroi("Gandalf", 2000, "mago");
const heroi2 = new Heroi("Aragorn", 87, "guerreiro");
const heroi3 = new Heroi("Shaolin", 30, "monge");
const heroi4 = new Heroi("Naruto", 16, "ninja");

// Chamando o método atacar individualmente
// heroi1.atacar();
// heroi2.atacar();

// --- BÔNUS: Usando Laço de Repetição (Loop) ---
// Coloquei todos em uma lista para demonstrar o uso de arrays e loops
const grupoDeHerois = [heroi1, heroi2, heroi3, heroi4];

console.log("--- Início da Batalha ---");

for (let i = 0; i < grupoDeHerois.length; i++) {
    grupoDeHerois[i].atacar();
}