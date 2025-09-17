//1

const cotacaoDolar = 5.20
const cotacaoEuro = 5.70

let valorReais = 100
console.log("Valor em reais: R$"+ valorReais)
console.log("Em dólar: US$"+ (valorReais / cotacaoDolar).toFixed(2))
console.log("Em euro: €"+ (valorReais / cotacaoEuro).toFixed(2))


//2

let idade = 17
let temCartao = false
let acompanhado = true

if ((idade >= 18 && temCartao) || acompanhado)
    console.log("Pode entrar no clube")
    console.log("Não pode entrar no clube")


//3

let nota = 5.5
let resultado = (nota >= 6) ? "Aprovado" : "Reprovado"
console.log("Resultado do aluno: " + resultado)