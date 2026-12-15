const socket = io();

const formulario = document.getElementById('formulario');
const campoTexto = document.getElementById('texto');
const campoNome = document.getElementById('nome');
const lista = document.getElementById('mensagens');
const listaCanais = document.getElementById('canais');
const tituloCanal = document.getElementById('titulo-canal');
let canalAtual = null;

function entrarNoCanal(canal) {
    canalAtual = canal;
    lista.replaceChildren();
    tituloCanal.textContent = '#' + canal;
    for (const botao of listaCanais.querySelectorAll('button')) {
        botao.classList.toggle('ativo', botao.dataset.canal === canal);
    }
    socket.emit('entrar', canal);
}

socket.on('canais', (canais) => {
    listaCanais.replaceChildren();
    for (const canal of canais) {
        const botao = document.createElement('button');
        botao.textContent = '#' + canal;
        botao.dataset.canal = canal;
        botao.addEventListener('click', () => {
            if (canal !== canalAtual) entrarNoCanal(canal);
        });
        const item = document.createElement('li');
        item.appendChild(botao);
        listaCanais.appendChild(item);
    }
    entrarNoCanal(canalAtual ?? canais[0]);
});

formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const texto = campoTexto.value.trim();
    if (!texto) return;

    const nome = campoNome.value.trim() || 'Anônimo';
    socket.emit('mensagem', { nome, texto });

    campoTexto.value = '';
    campoTexto.focus();
});

socket.on('mensagem', (dados) => {
    const item = document.createElement('li');
    item.textContent = `${dados.nome}: ${dados.texto}`;
    lista.appendChild(item);
    lista.scrollTop = lista.scrollHeight;
});
