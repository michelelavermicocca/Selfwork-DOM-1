let testo = document.querySelectorAll('.testo');
let primo_bottone = document.getElementById('primo');
let secondo_bottone = document.getElementById('secondo');
let terzo_bottone = document.getElementById('terzo');

primo_bottone.addEventListener('click', () => {
    testo.forEach((p) => {
        let r = Math.floor(Math.random() * 256)
        let g = Math.floor(Math.random() * 256)
        let b = Math.floor(Math.random() * 256) 
        p.style.color = `rgb(${r}, ${g}, ${b})`
    });
})

secondo_bottone.addEventListener('click', () => {
    testo.forEach((p) => {
        p.style.fontWeight = 'bold'
    })
})

terzo_bottone.addEventListener('click', () => {
    testo.forEach((p) => {
        if (p.style.display == 'block') {
            p.style.display = 'none'
        } else {
            p.style.display = 'block'
        }
    })
})