import {createServer} from 'http';
import {Server} from 'socket.io';
import express from 'express';

interface Mensagem {
    nome: string;
    texto: string;
}

interface ServidorParaCliente {
    canais: (lista: string[]) => void;
    mensagem: (msg: Mensagem) => void;
}

interface ClienteParaServidor {
    entrar: (canal: string) => void;
    mensagem: (msg: Mensagem) => void;
}

interface DadosDoSocket {
    canal?: string;
}

const CANAIS = ['geral', 'jogos', 'estudos'];

const app = express();
const httpServer = createServer(app);
const io = new Server<ClienteParaServidor, ServidorParaCliente, {}, DadosDoSocket>(httpServer);
const PORT = 3000;

app.use(express.static('public'));

app.get('/sobre', (req, res) => {
    res.send('Meu nome é Gabriel!');
});

io.on('connection', (socket) => {
    socket.emit('canais', CANAIS);

    socket.on('entrar', (canal) => {
        if (!CANAIS.includes(canal)) return;

        const anterior = socket.data.canal;
        if (anterior === canal) return;

        if (anterior) {
            socket.leave(anterior);
            io.to(anterior).emit('mensagem', { nome: 'Sistema', texto: 'Alguém saiu do canal' });
        }

        socket.join(canal);
        socket.data.canal = canal;
        io.to(canal).emit('mensagem', { nome: 'Sistema', texto: 'Alguém entrou no canal' });
    });

    socket.on('mensagem', (msg) => {
        const canal = socket.data.canal;
        if (!canal) return;
        if (typeof msg?.nome !== 'string' || typeof msg?.texto !== 'string') return;

        io.to(canal).emit('mensagem', { nome: msg.nome, texto: msg.texto });
    });

    socket.on('disconnect', () => {
        const canal = socket.data.canal;
        if (canal) {
            io.to(canal).emit('mensagem', { nome: 'Sistema', texto: 'Alguém saiu do canal' });
        }
    });
});

httpServer.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
