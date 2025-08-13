const amigos = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (!nombre) {
        alert('Debes escribir un nombre');
        return;
    }

    amigos.push(nombre);
    input.value = '';
    cargarLista();
}

function cargarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';

    for (const n of amigos) {
        const li = document.createElement('li');
        li.textContent = n;
        lista.appendChild(li);
    }

    document.getElementById('resultado').textContent = '';
}

function sortearAmigo() {
    if (!amigos.length) {
        alert('Necesitas agregar al menos un amigo');
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const elegido = amigos[indice];
    document.getElementById('resultado').textContent = `¡El elegido es: ${elegido}!`;
}