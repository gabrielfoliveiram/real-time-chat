import {createServer} from 'http';
import {Server} from 'socket.io';
import express from 'express';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);
const PORT = 3000;

app.use(express.static('public'));

app.get('/sobre', (req, res) => {
    res.send('Meu nome é Gabriel!');
});

io.on('connection', (socket) => {
    console.log('Novo usuário conectado');
    socket.on('disconnect', () => {
        io.emit('mensagem', { nome: 'Sistema', texto: 'Alguém saiu do chat' });
    });

    io.emit('mensagem', { nome: 'Sistema', texto: 'Alguém entrou no chat' });

    socket.on('mensagem', (msg) => {
        console.log('Mensagem recebida:', msg);
        io.emit('mensagem', msg);
    });
});

httpServer.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
