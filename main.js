let gattiTot = 44;
let gattiInFila = 6;

let file = parseInt(gattiTot / gattiInFila);
let gattiResto = gattiTot % gattiInFila;
let gattiMancanti = gattiInFila - gattiResto;

console.log("Ci sono " + file + " file di gatti e ne mancano " + gattiMancanti + " per una nuova fila, con un avanzo di " + gattiResto);