'use strict';

const pipe = function(...fns) {
  let list = []
  for (let i = 0; i < fns.length; i++) {
    if (typeof fns[i] === 'function') {
      list.push(fns[i]);
    } else {
      throw new Error();
    }
  }

  return function (value) {
    let result = value;
    for (let i = 0; i < list.length; i++) {
      const fn = list[i];
      result = fn(result);
    }
    return result;
  }
};
// const f = pipe(inc, twice, cube);
// const inc = x => ++x;
// const twice = x => x * 2;
// const cube = x => x ** 3;

// const f = pipe(inc, twice, cube);
// const x = f(5);
// console.log('result', x);

module.exports = { pipe };
