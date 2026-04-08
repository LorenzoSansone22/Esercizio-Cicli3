let scelta;
let valido = false;

while (!valido) {
    scelta = Number(prompt("Seleziona una bevanda (1: Acqua, 2: Coca, 3: Birra):"));

    switch (scelta) {
        case 1:
            console.log("È stata selezionata l'acqua");
            valido = true;
            break;
        case 2:
            console.log("È stata selezionata coca cola");
            valido = true;
            break;
        case 3:
            console.log("È stata selezionata birra");
            valido = true;
            break;
        default:
            alert("Scelta non corretta. Inserisci 1, 2 o 3.");
    }
}