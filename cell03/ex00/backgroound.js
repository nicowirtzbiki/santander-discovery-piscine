const button = document.getElementById('colorButton');

function getRandomColor() {
    const letters = '0123456789ABCDEF'
    let color = '#';
    let i = 0;
    while (i < 6) {
        color += letters[Math.floor(Math.random() * 16)]; //Math.random() gera um número aleatório entre 0 (inclusive) e 1 (exclusivo).
        i++;
    }
    return color;
}

button.addEventListener('click', function() {
    document.body.style.backgroundColor = getRandomColor();
});