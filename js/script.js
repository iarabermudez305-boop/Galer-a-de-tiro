let puntos = 0;
let vidas = 3;
let intervalo;
let jugador = prompt("Ingrese su nombre:");

if (jugador) {
  document.getElementById("jugador").textContent = "Jugador: " + jugador;
}

const objetivo = document.getElementById("objetivo");
const pantalla = document.getElementById("pantalla");
const puntosTexto = document.getElementById("puntos");
const vidasTexto = document.getElementById("vidas");

// Movimiento aleatorio
function moverObjetivo() {
  const x = Math.random() * (window.innerWidth - objetivo.offsetWidth);
  const y = Math.random() * (window.innerHeight - objetivo.offsetHeight);

  objetivo.style.left = x + "px";
  objetivo.style.top = y + "px";
}

// Intervalo de movimiento
intervalo = setInterval(moverObjetivo, 1000);

// Click en objetivo (acierto)
objetivo.addEventListener("click", function(e) {
  e.stopPropagation(); // IMPORTANTE
  puntos++;
  puntosTexto.textContent = puntos;

  // Dificultad progresiva
  if (puntos === 10) {
    objetivo.style.width = "50px";
    objetivo.style.height = "50px";
  }
});

// Click en pantalla (fallo)
pantalla.addEventListener("click", function() {
  vidas--;
  vidasTexto.textContent = vidas;

  // Feedback visual (pantalla roja)
  pantalla.style.backgroundColor = "red";
  setTimeout(() => {
    pantalla.style.backgroundColor = "#222";
  }, 200);

  if (vidas === 0) {
    clearInterval(intervalo);
    alert("Game Over " + (jugador || "") + " | Puntaje: " + puntos);
    location.reload();
  }
});