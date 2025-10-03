// ---------- PRIMER BLOQUE ----------
const nuestroPrimeritoObjeto = {
  claveComoString: 'valor',
  aquiHayUnNumero: 3000,
  esUnBooleano: true,
  unObjetoAnidado: {}
}

const nombre = 'Fran Quesada'
const escuela = 'Fictizia'

const profesor = { nombre, escuela }


// ---------- SEGUNDO BLOQUE ----------
const string = 'mi string'
// string = 'otra cosa diferente' 

const objeto = {
  propiedad1: 'Esta es mi propiedad original'
}

objeto.propiedad2 = 'Esta es una propiedad nueva'
objeto.propiedad1 = 'Esta propiedad la modifico'

const peligro = {
  propiedad1: 'Esta es mi propiedad original'
}
// peligro = { prohibido: 'Esto no lo puedo hacer' } 


// Uso de operador punto
const heroes = {
  dc: ['batman', 'superman'],
  marvel: ['spiderman', 'iron man']
}

const heroesDc = heroes.dc
console.log(heroesDc)

// Uso de destructuring
const heroes2 = {
  dc: ['batman', 'superman'],
  marvel: ['spiderman', 'iron man']
}

const { dc: heroesDc2 } = heroes2
console.log(heroesDc2)


// ---------- TERCER BLOQUE ----------
const dc = {
  heroes: {
    batman: {
      nombre: 'Bruce Wayne'
    },
    superman: {
      nombre: 'Clark Kent'
    }
  }
}

const { heroes: { batman } } = dc
console.log(batman)


const objeto2 = {
  nombre: 'Fran Quesada',
  edad: 26
}

const objetoCongelado = Object.freeze(objeto2)
objetoCongelado.localidad = 'Madrid' // No funciona
console.log(objetoCongelado)

const nuevoObjeto = {
  ...objetoCongelado,
  localidad: 'Madrid'
}
console.log(nuevoObjeto)
