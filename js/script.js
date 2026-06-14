/* Gerador de Senhas */

function gerarSenha () {
let caracteres = "ABCDEFGHIJKLMONPQRSTUVWXYZabcdefghijklmopqrstuvwxyz0123456789!@#$%&*";

let senha = "";

    for(let i = 0; i < 12; i++) {

        let posicao = Math.floor(Math.random() * caracteres.length);

        senha += caracteres[posicao];
    }

    document.getElementById("senha").textContent = senha;
}

/* Tamanho Letra */

function aumentarFonte() {

    let tamanhoAtual = window.getComputedStyle(document.body).fontSize;

    tamanhoAtual = parseFloat(tamanhoAtual);

    document.body.style.fontSize = (tamanhoAtual + 2) + "px";
}

function diminuirFonte() {
    let tamanhoAtual = window.getComputedStyle(document.body).fontSize;

    tamanhoAtual = parseFloat(tamanhoAtual);

    let novoTamanho = tamanhoAtual - 2;

    if (novoTamanho < 14) {
        novoTamanho = 14; 
    }

    document.body.style.fontSize = novoTamanho + "px";
}
/* Formulario */

const formulario = document.getElementById('contato');

formulario.addEventListener('submit', function(event) {
    event.preventDefault(); 
    alert('Página em construção');
});
/* Modo escuro */

function modoEscuro() {
    document.body.classList.toggle("darkMode");
}