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


    document.querySelector('#result').innerHTML = `
    <div class="row g-3 align-items-center">
    <!-- Prezzo Principale -->
    <div class="col-12">
        <div class="bg-success bg-opacity-10 border border-success border-3 rounded-4 p-4 text-center">
        <div class="h6 text-success text-uppercase fw-bold mb-2 opacity-75">
            Prezzo Totale
        </div>
        <div class="display-4 fw-bold text-success mb-0">
            ${prezzoFinale} €
        </div>
        </div>
    </div>
    
    <!-- Dettagli -->
    <div class="col-md-6 col-12">
        <div class="card border-0 bg-light h-100">
        <div class="card-body text-center p-3">
            <div class="text-muted text-uppercase fw-semibold small mb-1">Distanza</div>
            <div class="h5 fw-bold text-dark mb-0">${km} km</div>
        </div>
        </div>
    </div>
    
    <div class="col-md-6 col-12">
        <div class="card border-0 bg-light h-100">
        <div class="card-body text-center p-3">
            <div class="text-muted text-uppercase fw-semibold small mb-1">Età</div>
            <div class="h5 fw-bold text-dark mb-0">${anni} anni</div>
        </div>
        </div>
    </div>
    </div>`;
}


buttonBiglietto.addEventListener(
    'click', calcolaPrezzo
);