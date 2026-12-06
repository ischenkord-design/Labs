'use strict';


function contract(fn, ...types) {

  return function (...params) {
    for (let i = 0; i < types.length - 1; i++) {
      const typeName = types[i].name.toLowerCase();
      if (typeof params[i] !== typeName) {
        throw new TypeError(`Argument type ${typeName} expected`);
      }
    }
    const result = fn(...params);

    const returnType = types[types.length - 1].name.toLowerCase();
    if (typeof result !== returnType) {
      throw new TypeError(`Argument type ${returnType} expected`);
    }
    return result;
  }
}

// const add = (a, b) => a + b;
// const addNumbers = contract(add, Number, Number, Number);
// const res = addNumbers(2, 3);
// console.dir(res); // Output: 5


module.exports = { contract };
