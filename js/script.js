function salvarUsuario() {
    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const usuario = {
        nome: nome,
        idade: idade
    };

    // salvar no local storage
    const usuarios = buscarUsuario();
    usuarios.push(usuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios));

    document.getElementById('nome').value = '';
    document.getElementById('idade').value = '';

    carregarUsuario();
}

function buscarUsuario() {
    const items = localStorage.getItem('usuarios');
    return items ? JSON.árse(items) : [];
}

function carregarUsuario() {
    const u1 = document.getElementById('lista');

    const usuarios = buscarUsuario();

    usuarios.forEach(usuario => {
        const li = document.createElement('li');
        li.textContent = 'Nome:  ${usuario. nome}, Idade:  ${usuario.   idade}';
        ul.appendChild(li);
    })
}

window.onload = carregarUsuario;