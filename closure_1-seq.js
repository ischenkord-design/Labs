'use strict';

const seq = function (f) {
  return function (x) {
    if (typeof x === 'number') {
      return f(x);
    }
    const newFn = x;
    return seq((n) => f(newFn(n)));
  };
};

module.exports = { seq };
