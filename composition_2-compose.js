'use strict';

'use strict';

function compose(...fns) {
  let handlers = [];

  const inner = function (value) {
    let result = value;
    for (let i = fns.length - 1; i >= 0; i--) {
      try {
        const fn = fns[i];
        result = fn(result);
      } catch (e) {
        for (let h = 0; h < handlers.length; h++) {
          handlers[h](e);
        }
        return undefined;
      }
    }
    return result;
  }

  inner.on = function (type, handler) {
    if (type == 'error') {
      handlers.push(handler);
    }
  }

  return inner;
};

// const f = pipe(inc, twice, cube);
// const inc = x => ++x;
// const twice = x => x * 2;
// const cube = x => x ** 3;
// const fail = x => {
//   throw new Error(`Function fail(${x})`);
// };

// const f = compose(inc, twice, fail, cube);
// f.on('error', e => { console.log(`ERROR: ${e.message}`) });
// const x = f(5);
// console.log('result', x);

module.exports = { compose };
