const express = require('express');
const usuarioRoutes = require('./routes/usuarioRoutes');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensagem: 'API Connect funcionando!'
    });
});

app.get('/sobre', (req, res) => {
    res.json({
        nome: 'API Connect',
        tecnologia: 'Node.js + Express',
        versao: '1.0'
    });
});

app.use(usuarioRoutes);

app.listen(PORT, () => {
    console.log(`API rodando em http://localhost:${PORT}`);
});