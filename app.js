// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    while (true) {
        if (nombre === "") {
            alert("Por favor, escribe un nombre.");
            return;
        } else {
            let lista = document.getElementById("listaAmigos");
            lista.innerHTML += `<li>${nombre}</li>`;
            input.value = "";
            break;
        }
    }
}

function sortearAmigo() {
    let lista = document.getElementById("listaAmigos").getElementsByTagName("li");
    let resultado = document.getElementById("resultado");

    while (true) {
        if (lista.length === 0) {
            alert("No hay nombres para sortear.");
            return;
        } else {
            let indice = Math.floor(Math.random() * lista.length);
            let ganador = lista[indice].textContent;
            resultado.innerHTML = `<li>Tu amigo secreto es: <strong>${ganador}</strong></li>`;
            break;
        }
    }
}