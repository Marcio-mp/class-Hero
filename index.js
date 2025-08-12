//nome vai ser uma variavel.
//a experiencia vai ser calculada pelo tipo de monstro que for derrotado
//o level vai ser modificado se a quantidade de exp for suficiente.
// o tipo vai ser uma variavel, podendo ser escolhido entre 4 tipos, humano, besta, zumbi e elfo.
//exp dos monstros(Ogro = 20, vampire = 40, ghoul = 30 e boss = 50)
let monsters = [0, 20, 40, 30, 50 ]

class Hero{
    constructor(name, type){
        this.name = name
        this.type = type
        
        const index = Math.floor(Math.random() * monsters.length)
        this.exp = monsters[index]

        this.level()
        this.attack()

    }
    
    level(){
        if(this.exp >= 35){
        console.log("Você subiu de level")
        } else{
            console.log("Você ainda não subiu de level")
        }
    }
//Humano = espada, elfo = arco, besta = garra, zumbi = mordida
    attack(){   
        if(this.type === "Humano"){
            this.attack = "espada"
        } else if(this.type === "Elfo"){
            this.attack = "arco"
        } else if(this.type === "Besta"){
            this.attack = "garra"
        } else if (this.type === "Zumbi"){
            this.attack = "mordida"
        }
    }

    toString(){
        console.log(`O heroi ${this.name}, ${this.type}, atacou usando ${this.attack} e ganhou ${this.exp} de experiência`)
    }
}

let character = new Hero ("The3nd", "Humano")
character.toString()
    



