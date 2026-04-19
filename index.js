var contador = 0
var palavra = "HI"
var vogais = "aAeEiIoOuU"

for (let i = 0; i < palavra.length; i++){

let letra = palavra[i]

if (vogais.includes(letra)) {
    contador++;
  }
}

console.log("Total de vogais:", contador);