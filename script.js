const mesSelecionado = document.getElementById("mesSelecionado")

const inputs = document.querySelectorAll("input:not(#mesSelecionado)")

// definir mês atual
window.addEventListener("load", () => {

const hoje = new Date()

const mesAtual = hoje.toISOString().slice(0,7)

mesSelecionado.value = mesAtual

carregarDados()

})

// trocar mês

mesSelecionado.addEventListener("change", carregarDados)

// salvar automático

inputs.forEach(input => {

input.addEventListener("input", salvarDados)

})

function salvarDados(){

const mes = mesSelecionado.value

if(!mes) return

let dados = {}

inputs.forEach(input => {

dados[input.id] = input.value

})

localStorage.setItem("granaNinja_"+mes, JSON.stringify(dados))

calcularSaldo()

}

function carregarDados(){

const mes = mesSelecionado.value

const dados = JSON.parse(localStorage.getItem("granaNinja_"+mes)) || {}

inputs.forEach(input => {

input.value = dados[input.id] || ""

})

calcularSaldo()

}

function calcularSaldo(){

const salario =
Number(document.getElementById("salario").value) || 0

const caixaGuardado =
Number(document.getElementById("caixaGuardado").value) || 0

const caixaGuardarMes =
Number(document.getElementById("caixaGuardarMes").value) || 0

const faturaNubank =
Number(document.getElementById("faturaNubank").value) || 0

const faturaBB =
Number(document.getElementById("faturaBB").value) || 0

const faculdade =
Number(document.getElementById("faculdade").value) || 0

const gastar =
Number(document.getElementById("gastar").value) || 0

const gastos =
faturaNubank +
faturaBB +
faculdade +
gastar +
caixaGuardarMes

const saldo = salario - gastos

document.getElementById("saldoTotal").textContent =
"R$ " + saldo.toFixed(2)

}

// =======================
// IMAGEM SALVA NO NAVEGADOR
// =======================

const imagemInput = document.getElementById("imagemInput")
const imagemPreview = document.getElementById("imagemPreview")

// carregar imagem salva

window.addEventListener("load", () => {

const imagemSalva = localStorage.getItem("imagemPlanilha")

if(imagemSalva){

imagemPreview.src = imagemSalva

}

})
