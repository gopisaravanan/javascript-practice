const counter = function () {
  let count = 0;

  return () => {
    return ++count;
  };
};

const innerFunc = counter();
console.log(innerFunc());
console.log(innerFunc());
console.log(innerFunc());
