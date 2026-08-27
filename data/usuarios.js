const usuarios = [
    {
        id: 1,
        nome: 'João',
        email: 'joao@email.com'
    }
];

const gerarId = () => {
    return usuarios.length > 0
        ? Math.max(...usuarios.map(usuario => usuario.id)) + 1
        : 1;
};

module.exports = {
    usuarios,
    gerarId
};