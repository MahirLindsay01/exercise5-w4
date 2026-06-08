// TODO: Create a multiline string using template literals
const multilineString = `This is a stringthat spans
multiple lines using template literals.`;

console.log(multilineString);


// TODO: Create a function that uses template literals for HTML generation
const createCard = (name, description) => {
    return `
        <div class="card">
            <h2>${name}</h2>
            <p>${description}</p>
        </div>
    `;
}
console.log(createCard("Mahir", "I am a soon-to-be developer."));


// TODO: Convert regular functions to arrow functions
function add(a, b) {
    return a + b;
}
const addArrow = (a, b) => a + b;
console.log(addArrow(5, 3));

function greet(name) {
    return `Hello, ${name}!`;
}
const greetArrow = name => `Hello, ${name}!`;
console.log(greetArrow("Mahir"));



// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers);
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);
const sum = numbers.reduce((acc, num) => acc + num, 0);
console.log(sum);