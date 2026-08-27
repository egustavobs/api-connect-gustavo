const { usuarios, gerarId } = require('../data/usuarios');

const criarUsuario = (req, res) => {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            error: 'Nome e e-mail são obrigatórios.'
        });
    }

    const novoUsuario = {
        id: gerarId(),
        nome: nome,
        email: email
    };

    usuarios.push(novoUsuario);

    res.status(201).json({
        data: novoUsuario
    });
};

const listarUsuarios = (req, res) => {
    res.status(200).json(usuarios);
};

const buscarUsuario = (req, res) => {
    const id = Number(req.params.id);

    const usuario = usuarios.find(usuario => usuario.id === id);

    if (!usuario) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado!'
        });
    }

    res.status(200).json(usuario);
};

const atualizarUsuario = (req, res) => {
    const id = Number(req.params.id);
    const indice = usuarios.findIndex(usuario => usuario.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado!'
        });
    }

    const { nome, email } = req.body;

    usuarios[indice] = {
        id: id,
        nome: nome,
        email: email
    };

    res.status(200).json(usuarios[indice]);
};

const excluirUsuario = (req, res) => {
    const id = Number(req.params.id);
    const indice = usuarios.findIndex(usuario => usuario.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado!'
        });
    }

    usuarios.splice(indice, 1);

    res.status(204).send();
};

module.exports = {
    criarUsuario,
    listarUsuarios,
    buscarUsuario,
    atualizarUsuario,
    excluirUsuario
};