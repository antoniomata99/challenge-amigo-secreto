let amigos = [];

function agregarAmigo() {
    let nombre = document.getElementById('amigo').value;
    if (nombre == null || nombre == undefined || nombre == ''){
        alert('Debe ingresar un nombre válido');
        return;
    } else{
        amigos.push(nombre);
        console.log(amigos);
        mostrarListadoAmigos();
        document.getElementById('amigo').value = '';

    }
}

function mostrarListadoAmigos(){
    let listaMostrar = document.getElementById('listaAmigos');

    listaMostrar.innerHTML = '';

    for (let i = 0; i < amigos.length ; i++) {
        let li = document.createElement('li');
        li.textContent = amigos[i];
        listaMostrar.appendChild(li);
        
    }
}

function sortearAmigo() {
    let resultadoFinal = document.getElementById('resultado');
    if (amigos.length === 0){
        alert('No hay amigos para sortear, debe agregar uno');
        return;
    } else{
        let indiceArregloAmigos = Math.floor(Math.random() * amigos.length);
        let nombreSeleccionado = amigos[indiceArregloAmigos];
        resultadoFinal.innerHTML = `<li>Amigo sorteado: <strong>${nombreSeleccionado}</strong></li>`;
    }
}

