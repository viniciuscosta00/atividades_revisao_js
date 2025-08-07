const prompt = require("prompt-sync")()
let velocidade = parseInt(prompt("Digite a velocidade: "))
let v_permitida = 50

if (velocidade <= v_permitida){
    console.log("Sem multa")
}
else if (velocidade > v_permitida & velocidade <= 60){
    console.log("Multa leve")
}
else { 
    console.log("Multa grave")
}