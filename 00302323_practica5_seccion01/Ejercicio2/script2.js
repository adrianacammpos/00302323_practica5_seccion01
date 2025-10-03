// ===== Ejercicio 2 - Guia 5 =====
// Carrito de la compra con getter precioTotal

const carrito = {
  productos: [
    {
      nombre: 'papel higienico',
      unidades: 4,
      precio: 5
    },
    {
      nombre: 'chocolate',
      unidades: 2,
      precio: 1.5
    }
  ],

  get precioTotal() {
    let precio = 0
    for (let i = 0; i < this.productos.length; i++) {
      precio += this.productos[i].unidades * this.productos[i].precio
    }
    return precio
  }
}

// ===== PRUEBAS =====
console.log('--- PRUEBA 1: productos ---')
console.log(carrito.productos)

console.log('--- PRUEBA 2: precio total ---')
console.log(carrito.precioTotal) // debería dar (4*5) + (2*1.5) = 20 + 3 = 23
