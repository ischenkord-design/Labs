'use strict';

const array = () => {
  const a = [];

  const inner = (i) => a[i];
  inner.push = (p) => a.push(p);
  inner.pop = () => a.pop();

  return inner;
};

module.exports = { array };
