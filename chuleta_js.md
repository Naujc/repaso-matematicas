# Chuleta de JavaScript (resumen para principiantes)

Breve referencia con ejemplos y comandos para ejecutar en la consola (Node.js).

## Ejecución rápida
- Ejecutar un archivo: `node .\\archivo.js`
- Comprobar versión de Node: `node -v`

## Variables
- `var`: alcance global/función (evitar para código moderno).
- `let`: variable mutable con alcance de bloque.
- `const`: constante (referencia inmutable), alcance de bloque.

```javascript
let x = 5;
const y = 10;
```

## Tipos primitivos
- `Number`, `String`, `Boolean`, `null`, `undefined`, `Symbol`, `BigInt`.

```javascript
typeof 42; // 'number'
typeof 'hola'; // 'string'
```

## Operadores comunes
- Aritméticos: `+ - * / % **` (potencia: `**`).
- Comparación: `===` (estricto), `!==`, `==` (no estricto, evitar), `<, >, <=, >=`.
- Lógicos: `&&`, `||`, `!`.

## Control de flujo

```javascript
if (cond) { } else { }
for (let i = 0; i < 5; i++) { }
while (cond) { }
for (const item of array) { }
```

## Funciones
- Declaración:
```javascript
function sumar(a, b) { return a + b; }
```
- Función flecha:
```javascript
const restar = (a, b) => a - b;
```

## Arrays
- Crear: `[]`; métodos comunes:
  - `push`, `pop`, `shift`, `unshift`
  - `map`, `filter`, `reduce`, `forEach`, `find`, `some`, `every`

```javascript
const nums = [1,2,3];
const dobles = nums.map(n => n * 2);
const positivos = nums.filter(n => n > 0);
```

## Objetos
- Sintaxis y acceso:
```javascript
const persona = { nombre: 'Ana', edad: 25 };
console.log(persona.nombre);
```
- Destructuring:
```javascript
const { nombre, edad } = persona;
```

## Strings
- Plantillas: `` `Hola ${nombre}` ``
- Métodos útiles: `split`, `trim`, `toLowerCase`, `toUpperCase`, `includes`, `replace`.

## Spread y Rest

```javascript
const a = [1,2];
const b = [...a, 3]; // spread
function suma(...args) { return args.reduce((s,x)=>s+x,0); } // rest
```

## Promesas y async/await

```javascript
// Promise
fetch(url)
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));

// async/await
async function obtener() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    return data;
  } catch (e) { console.error(e); }
}
```

## Módulos (Node.js / ES Modules)
- Exportar: `export` / `module.exports`
- Importar: `import ... from '...'` / `require('...')`

## Manejo de errores

```javascript
try {
  // código
} catch (err) {
  console.error(err);
} finally {
  // siempre
}
```

## DOM y eventos (navegador)

```javascript
const btn = document.querySelector('#miBtn');
btn.addEventListener('click', () => console.log('clic'));
```

## Console (útil para depurar)
- `console.log`, `console.error`, `console.warn`, `console.table`, `console.time/console.timeEnd`.

## Métodos de array esenciales (ejemplos)
- `map`: transforma: `arr.map(x => x*2)`
- `filter`: filtra: `arr.filter(x => x>0)`
- `reduce`: acumula: `arr.reduce((acc,x)=>acc+x,0)`

## Buenas prácticas rápidas
- Usa `===` y `!==` para comparaciones estrictas.
- Prefiere `let`/`const` sobre `var`.
- Mantén funciones pequeñas y con una sola responsabilidad.

## Ejemplitos rápidos (copia y pega)

```javascript
// 1) Sumar
function sumar(a,b){return a+b}
console.log('sumar', sumar(2,3));

// 2) Par o impar
const esPar = n => n % 2 === 0;
console.log('esPar(3):', esPar(3));

// 3) Filtrar positivos
const filtrarPositivos = arr => arr.filter(n => n > 0);
console.log(filtrarPositivos([-1,0,5,2]));
```

## Ejecutar ejemplos desde PowerShell
```powershell
cd 'C:\\Users\\naujc\\Desktop\\programacion\\pryectos\\varios'
node .\\main.js
```

---
Si quieres, puedo:
- Crear archivos `ej1.js`..`ej5.js` con ejemplos ejecutables, o
- Integrar la chuleta como `README.md` o abrirla desde el editor.

Fin de la chuleta.
