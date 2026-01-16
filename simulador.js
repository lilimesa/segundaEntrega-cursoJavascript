// Objeto para llevar el marcador
const marcador = {
  usuario: 0,
  computadora: 0
};
    
// FUNCIÓN 1: Genera jugada de la computadora
function obtenerJugadaComputadora() {
  const numero = Math.floor(Math.random() * 3);
  if (numero === 0) {
    return "piedra";
  } else if (numero === 1) {
    return "papel";
  } else {
    return "tijera";
  }
}

// FUNCIÓN 2: Determina quién ganó
function determinarGanador(jugador, computadora) {
  if (jugador === computadora) {
    return "empate";
  }
  
  if (jugador === "piedra" && computadora === "tijera") {
    return "ganaste";
  }
  
  if (jugador === "papel" && computadora === "piedra") {
    return "ganaste";
  }
  
  if (jugador === "tijera" && computadora === "papel") {
    return "ganaste";
  }
  
  return "perdiste";
}

// FUNCIÓN 3: Actualiza el marcador en pantalla
function actualizarMarcador() {
  document.getElementById("marcador").textContent = 
    "Tú: " + marcador.usuario + " | Computadora: " + marcador.computadora;
}

// FUNCIÓN 4: Jugar una ronda
function jugar(jugadaJugador) {
  const jugadaComputadora = obtenerJugadaComputadora();
  
  const emojis = {
    piedra: "🪨",
    papel: "📄",
    tijera: "✂️"
  };
  
  document.getElementById("jugadas").textContent = 
    "Tú: " + emojis[jugadaJugador] + " | Computadora: " + emojis[jugadaComputadora];
  
  const resultado = determinarGanador(jugadaJugador, jugadaComputadora);
  
  if (resultado === "ganaste") {
    document.getElementById("resultado").textContent = "🎉 ¡GANASTE! 🎉";
    document.getElementById("resultado").style.color = "green";
    marcador.usuario = marcador.usuario + 1;
  } else if (resultado === "perdiste") {
    document.getElementById("resultado").textContent = "😢 Perdiste 😢";
    document.getElementById("resultado").style.color = "red";
    marcador.computadora = marcador.computadora + 1;
  } else {
    document.getElementById("resultado").textContent = "🤝 ¡Empate! 🤝";
    document.getElementById("resultado").style.color = "orange";
  }
  
  actualizarMarcador();
}