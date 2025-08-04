// Variables
let numSecreto = Math.floor( Math.random()*10 ) + 1; // <- Da un número aleatorio del 1 al 10 
let numUsuario = 0;
let contador = 0;
let maxIntentos = 3;

// Mensaje de bienvenida
alert('Hello there~');

// Ciclo que se repite hasta que el numUsuario sea igual al numSecreto
do {
    // Lectura del número a través del método prompt
    numUsuario = parseInt(prompt('Dame un número entre 1 a 10, por favor: '));
    console.log(`Ojito! Tu número es: ${numUsuario}`);

    /** Esto realiza comparación entre ambos números.
     * Da una pista al usuario si el número es mayor o menor. */
    if (numUsuario > numSecreto) {
        alert(`Tu número es mayor! \nEste fue tu número: ${numUsuario}`);
    } else if (numUsuario < numSecreto) {
        alert(`Tu número es menor! \nEste fue tu número: ${numUsuario}`);
    }
    contador++;
    console.log(`Intento: ${contador}`);
} while (numUsuario != numSecreto && contador < maxIntentos);

/** Si el usuario acierta o no el número
 *  Asigna un texto según sea el caso*/
let textoFinalJuego = (numUsuario == numSecreto ? 'Acertaste el número!' : 'Deng! No adivinaste.');
alert(`${textoFinalJuego} \nEl número era: ${numSecreto}. \nFue en ${contador} intento(s).`);
