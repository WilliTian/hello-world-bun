import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

console.log("Welcome to Bun!");

const rl = createInterface({ input, output });

const name = await rl.question("What is your name? ");
const age = await rl.question("How old are you? ");
rl.close();

console.log(`Hello, ${name}!`);
console.log(`At ${age}, it is a great time to learn how to code.`);
