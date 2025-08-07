const prompt = require("prompt-sync")()
let a = parseInt(prompt("Digite o lado 1: "))
let b = parseInt(prompt("Digite o lado 2: "))
let c = parseInt(prompt("Digite o lado 3: "))

if (a == b & b ==c){
    console.log("Equilatero")
}

else if (a == b & b != c){
    console.log("Isosceles")
}
else if (a == c & c != b){
    console.log("Isosceles")
}
else if (c == b & c != a){
    console.log("Isosceles")
}

else{
    console.log("Escaleno")
}