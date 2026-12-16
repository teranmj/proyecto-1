// Array con al menos 10 imágenes de Unsplash de alta calidad
const IMAGENES_FONDO = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80"
]

const TIEMPO_CAMBIO_MS = 15000 // 15 segundos
let indiceAnterior = -1

function configurarEstilosBaseFondo() {
  document.body.style.backgroundSize = "cover"
  document.body.style.backgroundPosition = "center"
  document.body.style.backgroundRepeat = "no-repeat"
}

function cambiarFondoAleatorio() {
  if (IMAGENES_FONDO.length === 0) return

  let indiceNuevo
  // Evita que salga exactamente la misma imagen dos veces seguidas
  do {
    indiceNuevo = Math.floor(Math.random() * IMAGENES_FONDO.length)
  } while (indiceNuevo === indiceAnterior && IMAGENES_FONDO.length > 1)

  indiceAnterior = indiceNuevo
  const urlSeleccionada = IMAGENES_FONDO[indiceNuevo]

  document.body.style.backgroundImage = `url('${urlSeleccionada}')`
  console.log(`Fondo actualizado (imagen #${indiceNuevo + 1})`)
}

function iniciarFondoDinamico() {
  configurarEstilosBaseFondo()
  // Invocamos una vez al cargar para que no haya que esperar los primeros 15s
  cambiarFondoAleatorio()
  // Programamos el cambio cada 15 segundos
  setInterval(cambiarFondoAleatorio, TIEMPO_CAMBIO_MS)
}

iniciarFondoDinamico()
