// 1. Array operations

// Implementa una función head (inmutable), tal que, dado un array como entrada extraiga y devuelva su primer elemento. Utiliza destructuring.
const head = (array) => {
  const [firstElement] = array;
  return firstElement;
};

// Implementa una función tail (inmutable), tal que, dado un array como entrada devuelta todos menos el primer elemento. Utiliza rest operator.
const tail = (array) => {
  const [, ...restElements] = array;
  return restElements;
};

// Implementa una función init (inmutable), tal que, dado un array como entrada devuelta todos los elementos menos el ultimo. Utiliza metodos de Array.prototype.
const init = (array) => array.slice(0, -1);

// Implementa una función last (inmutable), tal que, dado un array como entrada devuelva el ultimo elemento. Utiliza metodos de Array.prototype.
const last = (array) => array[array.length - 1];

// 2. Concat

// Implementa una función concat (inmutable) tal que, dados 2 arrays como entrada, devuelva la concatenación de ambos. Utiliza rest / spread operators.
const concat = (a, b) => [...a, ...b];

// Implementa una nueva versión de concat donde se acepten múltiples arrays de entrada (más de 2). No utilices el método Array.prototype.concat.
const concatMany = (...arrays) => arrays.flat();

// 3. Clone Merge

// Implementa una función clone que, a partir de un objeto de entrada source devuelva un nuevo objeto con las propiedades de source:
const clone = (source) => ({ ...source });

// Implementa una función merge que, dados dos objetos de entrada source y target, devuelva un nuevo objeto con todas las propiedades de target y de source, y en caso de propiedades con el mismo nombre, source sobreescribe a target.
/* Por ejemplo, dados estos 2 objetos:

const a = { name: "Maria", surname: "Ibañez", country: "SPA" };
const b = { name: "Luisa", age: 31, married: true };
el resultado de mezclar a sobre b sería:

merge(a, b); // {name: "Maria", age: 31, married: true, surname: "Ibañez", country: "SPA"}
TIP: Puedes usar la función "clone" del apartado A.*/
const merge = (source, target) => {
  return { ...clone(target), ...clone(source) };
};

/*
  4. Read Books
  Crea una función isBookRead que reciba una lista de libros y un título y devuelva si se ha leído o no dicho libro. Un libro es un objeto con title como string y isRead como booleano. En caso de no existir el libro devolver false TIP: Existe un método de Array.prototype que te ayudará a buscar según un patrón.
 */
const isBookRead = (books, titleToSearch) => {
  const book = books.find((currentBook) => currentBook.title === titleToSearch);
  return book ? book.isRead : false;
};

/*
  5. Slot Machine

  El objetivo de este ejercicio es crear una máquina tragaperras utilizando clases donde cada vez que juguemos insertemos una moneda. Cada máquina tragaperras (instancia) tendrá un contador de monedas que automáticamente se irá incrementando conforme vayamos jugando.

  Cuando se llame al método play el número de monedas se debe incrementar de forma automática y debe generar tres booleanos aleatorios que representarán el estado de las 3 ruletas. El usuario habrá ganado en caso de que los tres booleanos sean true, y por tanto deberá mostrarse por consola el mensaje:

  "Congratulations!!!. You won <número de monedas> coins!!";
  y reiniciar las monedas almacenadas, ya que las hemos conseguido y han salido de la máquina. En caso contrario deberá mostrar otro mensaje:
  "Good luck next time!!".
  Play: suma una moneda, genera 3 booleanos aleatorios y paga si los 3 son true.
 */
class SlotMachine {
  #coins = 0; // Monedas dentro de la maquina
  #reels = 3; // Las ruletas de la máquina (para mejorar el codigo)
  #playerCoins = 0; // Monedas ganadas por el jugador

  #hasJackpot() {
    return Array.from({ length: this.#reels }, () => Math.random() >= 0.5).every(Boolean);
  }

  get coins() {
    return this.#coins;
  }

  get playerCoins() {
    return this.#playerCoins;
  }

  play() {
    this.#coins += 1;

    if (this.#hasJackpot()) {
      const wonCoins = this.#coins;
      this.#playerCoins += wonCoins;
      console.log(`Congratulations!!!. You won ${wonCoins} coins!!`);
      this.#coins = 0;
      return;
    }

    console.log('Good luck next time!!');
  }
}

// Demo de todas las tareas

const printTitle = (title) => {
  console.log('\n');
  console.log(`=== ${title} ===`);
};

const printResult = (label, value) => {
  console.log(`${label}:`, value);
};

printTitle('1. Array operations');
const sampleArray = [1, 2, 3, 4];
printResult('head', head(sampleArray));
printResult('tail', tail(sampleArray));
printResult('init', init(sampleArray));
printResult('last', last(sampleArray));

printTitle('2. Concat');
printResult('concat', concat([1, 2], [3, 4]));
printResult('concatMany', concatMany([1, 2], [3, 4], [5, 6], [7, 8]));

printTitle('3. Clone / Merge');
const a = { name: 'Maria', surname: 'Ibañez', country: 'SPA' };
const b = { name: 'Luisa', age: 31, married: true };
printResult('clone(a)', clone(a));
printResult('merge(a, b)', merge(a, b));

printTitle('4. Read Books');
const books = [
  { title: 'Harry Potter y la piedra filosofal', isRead: true },
  { title: 'Canción de hielo y fuego', isRead: false },
  { title: 'Devastación', isRead: true },
];

printResult('Devastación', isBookRead(books, 'Devastación'));
printResult('Canción de hielo y fuego', isBookRead(books, 'Canción de hielo y fuego'));
printResult('Los Pilares de la Tierra', isBookRead(books, 'Los Pilares de la Tierra'));

printTitle('5. Slot Machine');
const machine1 = new SlotMachine();
machine1.play();
machine1.play();
machine1.play();
machine1.play();
machine1.play();
