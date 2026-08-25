console.log("Conectado ao Servidor");

const EscolhaClima = document.getElementById("Clima");
const RespostaClima = document.getElementById("RespostaClima");

EscolhaClima.addEventListener("change", function () {
    if (this.value == "chuva") {
        RespostaClima.textContent = ("não se tem sol");
    } else if (this.value == "sol") {
        RespostaClima.textContent = ("não se tem chuva");
    } else {
        RespostaClima.textContent = ("");
    }
});

const EscolhaLuvaAnel = document.getElementById("EscolhaLuvaAnel");
const RespostaLuvaAnel = document.getElementById("RespostaLuvaAnel");

EscolhaLuvaAnel.addEventListener("change", function () {
    if (this.value == "luva") {
        RespostaLuvaAnel.textContent = ("não se põe o anel");
    } else if (this.value == "anel") {
        RespostaLuvaAnel.textContent = ("não se calça a luva");
    } else {
        RespostaLuvaAnel.textContent = ("");
    }
});

const EscolhaLugar = document.getElementById("EscolhaLugar");
const RespostaLugar = document.getElementById("RespostaLugar");

EscolhaLugar.addEventListener("change", function () {
    if (this.value == "ares") {
        RespostaLugar.textContent = ("não fica no chão");
    } else if (this.value == "chao") {
        RespostaLugar.textContent = ("não sobe aos ares");
    } else {
        RespostaLugar.textContent = ("");
    }
});

const EscolhaDinheiro = document.getElementById("EscolhaDinheiro");
const RespostaDinheiro = document.getElementById("RespostaDinheiro");

EscolhaDinheiro.addEventListener("change", function () {
    if (this.value == "guarda") {
        RespostaDinheiro.textContent = ("não compro o doce");
    } else if (this.value == "compra") {
        RespostaDinheiro.textContent = ("gasto o dinheiro");
    } else {
        RespostaDinheiro.textContent = ("");
    }
});

const EscolhaBrincadeira = document.getElementById("EscolhaBrincadeira");
const NaoSei = document.getElementById("NaoSei");

EscolhaBrincadeira.addEventListener("change", function () {
    if (this.value == "tranquilo") {
        NaoSei.textContent = ("Ou se");
    }
});

const tela = document.getElementById("pqpq");

function MudarTema() {
    tela.classList.toggle("classeDark")
}

function SalvarTema() {
    let ValorTela = tela.classList.value
    localStorage.setItem("temaUsuario", ValorTela);
}

window.onload = function () {
    let TemaArmazenado = localStorage.getItem("temaUsuario")
    if (TemaArmazenado) {
        tela.classList.toggle(TemaArmazenado)
    }
}