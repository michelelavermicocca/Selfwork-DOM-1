let testo = document.querySelectorAll('.testo');
let primo_bottone = document.getElementById('primo');
let secondo_bottone = document.getElementById('secondo');
let terzo_bottone = document.getElementById('terzo');

let grassetto = false;
let nascosto = false;

function colore_random(){
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

primo_bottone.addEventListener('click', ()=> {
    testo.forEach((p) => {
        p.style.color = colore_random();
    });
});

secondo_bottone.addEventListener('click', () => {
    grassetto = !grassetto;
    testo.forEach((p) => {
        p.style.fontWeight = grassetto ? 'bold' : 'normal';
    });
});

terzo_bottone.addEventListener('click', () =>{
    nascosto = !nascosto;
    testo.forEach((p) => {
        p.style.display = nascosto ? 'none' : '';
    });
});