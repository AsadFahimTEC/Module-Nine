// common js to esm

// const { a } = require('./file2');



// const {a: x} = require("./file3");



// const { add } = require("./utils/add");

// const { subs } = require("./utils/subs");

// const {add, subs} = require("./utils")

// console.log(a, x);



import { a } from "./file_es2.mjs";
import { a as x } from "./file_es3.mjs";
import utils from "./utils_esm/index.mjs";

console.log(utils.add(2, 3));
console.log(utils.biyog(x, a));
console.log(a, x);
