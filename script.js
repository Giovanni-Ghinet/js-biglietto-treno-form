const prezzoAlKm = 0.21;
// Lettura e conversione input (corretto dal tuo prompt)

const buttonBiglietto = document.querySelector('#bottone');
//Funzione principale: legge input, valida, calcola e mostra risultato

function calcolaPrezzo() {
    // Lettura e conversione input (corretto dal tuo prompt)
    let km = parseFloat(document.querySelector('#kmInput').value);
    let anni = parseInt(document.querySelector('#anniInput').value);
    // Validazione km e età 

    if (isNaN(km) || km < 1) {
        alert("Km non validi! Minimo 1 km. Ricarica e riprova.");
        console.log("Errore: km inferiori a 1 o non numerico");
        return;
    } else if (isNaN(anni) || anni < 0 || anni > 130) {
        alert("Età non valida! (0-130 anni). Ricarica e riprova.");
        console.log("Errore: età fuori dal range");
        return;
    }

    // Calcolo solo se TUTTO valido
    let prezzoSenzaSconti = km * prezzoAlKm;
    let prezzoFinale = prezzoSenzaSconti;

    // Applicazione sconti 
    if (anni < 18) {
        prezzoFinale *= 0.8;  // 20% sconto minorenni
    } else if (anni >= 65) {
        prezzoFinale *= 0.6;  // 40% sconto anziani
    }

    prezzoFinale = prezzoFinale.toFixed(2);

    // Output in HTML + console
    document.querySelector('#result').innerHTML =
        `Prezzo totale: <strong>${prezzoFinale} €</strong><br>
                 Dettagli: ${km} km, ${anni} anni`;
    console.log(`Prezzo totale: ${prezzoFinale} €`);
}


buttonBiglietto.addEventListener(
    'click', calcolaPrezzo
);