// Clave para guardar el tema en localStorage
const CLAVE_TEMA = "dashboard_tema"

// Elementos del DOM
const btnTema = document.querySelector("#btn-tema")
const fraseElemento = document.querySelector("#frase")
const horaElemento = document.querySelector("#hora")
const fechaElemento = document.querySelector("#fecha")
const mensajeEstado = document.querySelector("#mensaje-estado")

// ---------- Funciones Helpers ----------

// Añadir cero a la izquierda si el número es menor que 10
function dosDigitos(numero) {
  return numero < 10 ? `0${numero}` : `${numero}`
}

// Formatear fecha como DD/MM/AAAA
function formatearFecha(fecha) {
  const dia = dosDigitos(fecha.getDate())
  const mes = dosDigitos(fecha.getMonth() + 1)
  const anio = fecha.getFullYear()

  return `${dia}/${mes}/${anio}`
}

// Formatear hora 24h como HH:MM:SS
function formatearHora(fecha) {
  const horas = dosDigitos(fecha.getHours())
  const minutos = dosDigitos(fecha.getMinutes())
  const segundos = dosDigitos(fecha.getSeconds())

  return `${horas}:${minutos}:${segundos}`
}

// Obtener la frase exacta según la hora y los minutos (en minutos totales desde las 00:00)
function obtenerFrasePorHora(horas, minutos) {
  const totalMinutos = horas * 60 + minutos

  if (totalMinutos >= 0 && totalMinutos < 6 * 60) {
    return "Aún es madrugada, toca descansar o avanzar en silencio."
  } else if (totalMinutos >= 6 * 60 && totalMinutos < 12 * 60) {
    return "Buenos días, empieza la jornada con calma y foco."
  } else if (totalMinutos >= 12 * 60 && totalMinutos < 14 * 60) {
    return "Mediodía, buen momento para respirar y recargar energía."
  } else if (totalMinutos >= 14 * 60 && totalMinutos < 18 * 60) {
    return "Tarde en marcha, sigue paso a paso con lo importante."
  } else if (totalMinutos >= 18 * 60 && totalMinutos < 21 * 60) {
    return "Últimas horas de la tarde, ve cerrando pendientes."
  } else if (totalMinutos >= 21 * 60 && totalMinutos < 23 * 60) {
    return "Noche tranquila, buen momento para desconectar."
  } else {
    return "Casi medianoche, es hora de ir cerrando el día."
  }
}

// Actualizar el icono del botón según si está activo dark-theme
function actualizarIconoTema() {
  const esOscuro = document.body.classList.contains("dark-theme")
  btnTema.textContent = esOscuro ? "☀️" : "🌙"
}

// Aplicar tema claro u oscuro y guardarlo en localStorage
function aplicarTema(esOscuro) {
  document.body.classList.toggle("dark-theme", esOscuro)
  actualizarIconoTema()

  try {
    localStorage.setItem(CLAVE_TEMA, esOscuro ? "dark" : "light")
  } catch (error) {
    console.warn("No se pudo guardar el tema en localStorage:", error)
  }

  console.log("Tema aplicado:", esOscuro ? "dark" : "light")
}

// Cargar tema guardado al iniciar
function cargarTemaGuardado() {
  try {
    const temaGuardado = localStorage.getItem(CLAVE_TEMA)
    const esOscuro = temaGuardado === "dark"
    document.body.classList.toggle("dark-theme", esOscuro)
    actualizarIconoTema()
    console.log("Tema cargado al iniciar:", esOscuro ? "dark" : "light")
  } catch (error) {
    console.warn("No se pudo leer el tema de localStorage:", error)
    actualizarIconoTema()
  }
}

// ---------- Actualización del Reloj ----------

function actualizarReloj() {
  const ahora = new Date()

  horaElemento.textContent = formatearHora(ahora)
  fechaElemento.textContent = formatearFecha(ahora)
  fraseElemento.textContent = obtenerFrasePorHora(
    ahora.getHours(),
    ahora.getMinutes(),
  )
}

// ---------- Eventos e Inicio ----------

btnTema.addEventListener("click", () => {
  const seraOscuro = !document.body.classList.contains("dark-theme")
  aplicarTema(seraOscuro)
})

cargarTemaGuardado()
actualizarReloj()
setInterval(actualizarReloj, 1000)