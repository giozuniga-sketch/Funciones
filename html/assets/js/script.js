
const pintar = (elemento, color = 'green') => {

    let elementoACambiar = elemento.target || elemento;

    elementoACambiar.style.backgroundColor = color;
};

const ele = document.getElementById("ele1");

ele.addEventListener("click", function(event) {
    pintar(event, 'yellow');
});

ele.style.backgroundColor = 'green';