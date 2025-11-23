const args = process.argv.slice(2); 
const num1 = parseFloat(args[0]);
const num2 = parseFloat(args[1]);
const operation = args[2];

let result;

switch (operation) {
    case 'add': result = num1 + num2; break;
    case 'subtract': result = num1 - num2; break;
    case 'multiply': result = num1 * num2; break;
    case 'divide': result = num1 / num2; break;
    default: result = 'Invalid operation';
}

console.log(`Result: ${result}`); 