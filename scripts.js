const circulo = document.querySelector('.circulo');
const imagem = document.querySelector('.starbucks');
const opcoes = document.querySelectorAll('.botao-menu');

function selecionar(opcao) {
    circulo.style.backgroundColor = opcao.dataset.cor;
    imagem.src = opcao.dataset.imagem;
    imagem.alt = opcao.getAttribute('aria-label');
    for (const botao of opcoes) {
        botao.setAttribute('aria-pressed', String(botao === opcao));
    }
}

for (const opcao of opcoes) {
    opcao.addEventListener('click', () => selecionar(opcao));
}
selecionar(opcoes[0]);
