// convert to more or less specific types
let a = 'hello';
let b = a; // less specific
let c = a; // more specific
// angle-bracket syntax
let d = 'world';
let e = 'world';
const addOrConcat = (a, b, c) => {
    if (c === 'add')
        return a + b;
    return '' + a + b;
};
let myVal = addOrConcat(2, 3, 'concat');
// TS sees no problem but a string is returned
let nextVal = addOrConcat(2, 3, 'concat');
// 10 as string;
10; // it over-rules TypeScript
// DOM manipulation
const img = document.querySelector('img');
const myImg = document.getElementById('#img');
const nextImg = document.getElementById('#img');
img.src;
myImg.src;
nextImg.src;
export {};
//# sourceMappingURL=main.js.map