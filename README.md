# 💬 Chat em Tempo Real

Chat no navegador em que as mensagens aparecem na hora para todas as pessoas conectadas, sem recarregar a página. Feito com **Node.js**, **TypeScript**, **Express** e **Socket.IO**.

![Demonstração do chat](docs/demo.gif)

## ✨ Funcionalidades

- Mensagens em tempo real entre várias abas ou computadores
- Nome de quem enviou em cada mensagem (ou "Anônimo" se o campo ficar vazio)
- Aviso automático quando alguém entra ou sai do chat
- Proteção contra XSS: as mensagens são exibidas como texto puro, nunca como HTML

## 🛠️ Tecnologias

| Tecnologia | Para que foi usada |
|---|---|
| Node.js + TypeScript | Servidor com tipagem estática |
| Express | Servir a página HTML |
| Socket.IO | Comunicação em tempo real via WebSocket |
| tsx | Rodar TypeScript direto, com recarregamento automático |

## 🚀 Como rodar

Pré-requisito: [Node.js](https://nodejs.org) instalado.

```bash
git clone https://github.com/gabrielfoliveiram/chat-tempo-real.git
cd chat-tempo-real
npm install
npm run dev
```

Abra http://localhost:3000 em duas abas e converse entre elas.

## 🧠 Como funciona

```
Navegador A  --"mensagem"-->  Servidor  --"mensagem"-->  Todos os navegadores
```

1. Ao abrir a página, o navegador abre uma conexão permanente com o servidor pelo Socket.IO.
2. Ao enviar uma mensagem, o navegador emite o evento `mensagem` com `{ nome, texto }`.
3. O servidor recebe e reenvia a mensagem para todos os conectados com `io.emit`.
4. Cada navegador recebe o evento e adiciona a mensagem na lista.

## 📚 O que aprendi

- A diferença entre o modelo pedido/resposta do HTTP e a conexão bidirecional do WebSocket
- Por que o Socket.IO precisa de um servidor HTTP do Node (`createServer`) em volta do Express
- Por que o script que manipula a página deve ficar no final do `<body>`
- Por que usar `textContent` em vez de `innerHTML` para evitar XSS

## 🔜 Próximos passos

- [ ] Salas de conversa separadas
- [ ] Lista de quem está online
- [ ] Indicador de "fulano está digitando..."
- [ ] Deploy online
