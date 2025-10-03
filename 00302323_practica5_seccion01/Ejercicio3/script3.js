// ===== Ejercicio 3 – Guia 5 =====

const estanteria = {
  libros: [
    { nombre: 'El caballero oscuro', autor: 'Frank Miller', leido: false },
    { nombre: 'El mundo amarillo', autor: 'Albert Espinosa', leido: false },
    { nombre: 'Harry Potter y el caliz de fuego', autor: 'J.K. Rowling', leido: true },
    { nombre: 'El ingenioso hidalgo Don Quijote de la Mancha', autor: 'Miguel de Cervantes', leido: false },
    { nombre: 'Berserk', autor: 'Kentaro Miura', leido: true },
    { nombre: 'Iliada', autor: 'Homero', leido: false }
  ],

  // Metodo log
  log() {
    console.log('--- PRUEBA 1: metodo log() ---')
    for (const libro of this.libros) {
      const prefijo = libro.leido ? 'Ya has' : 'Aun no has'
      console.log(`${prefijo} leido ${libro.nombre} de ${libro.autor}`)
    }
  },

  // Metodo sugerencia
  sugerencia() {
    const librosNoLeidos = this.libros.filter(libro => !libro.leido)
    if (librosNoLeidos.length === 0) {
      console.log('Ya no quedan libros pendientes')
      return
    }
    const indiceRandom = Math.floor(Math.random() * librosNoLeidos.length)
    const elementoRandom = librosNoLeidos[indiceRandom]
    console.log(`--- PRUEBA 2: metodo sugerencia() ---`)
    console.log(`Te sugiero ${elementoRandom.nombre} de ${elementoRandom.autor}`)
  }
}

// ===== PRUEBAS =====
estanteria.log()
estanteria.sugerencia()
