// 1. Seleciona todos os botões de LIKE e adiciona a função de clique
const botoesLike = document.querySelectorAll(".botao-like");

botoesLike.forEach(function(botao) {
    botao.addEventListener("click", function() {
        let contador = botao.querySelector("span");
        contador.textContent++;
        console.log("Like adicionado!");
    });
});

// 2. Seleciona todos os botões de DISLIKE e adiciona a função de clique
const botoesDislike = document.querySelectorAll(".botao-dislike");

botoesDislike.forEach(function(botao) {
    botao.addEventListener("click", function() {
        let contador = botao.querySelector("span");
        contador.textContent++;
        console.log("Dislike adicionado!");
    });
});