type One = string;
type Two = string | number;
type Three = 'hello';

// convert to more or less specific types

let a: One = 'hello';
let b = a as Two; // less specific
let c = a as Three; // more specific

// angle-bracket syntax
let d = <One>'world';
let e = <string | number>'world';

const addOrConcat = (
  a: number,
  b: number,
  c: 'add' | 'concat'
): number | string => {
  if (c === 'add') return a + b;
  return '' + a + b;
};

let myVal: string = addOrConcat(2, 3, 'concat') as string;

// TS sees no problem but a string is returned
let nextVal: number = addOrConcat(2, 3, 'concat') as number;

// 10 as string;
10 as unknown as string; // it over-rules TypeScript

// DOM manipulation
const img = document.querySelector('img')!;
const myImg = document.getElementById('#img')! as HTMLImageElement;
const nextImg = <HTMLImageElement>document.getElementById('#img');

img.src;
myImg.src;
nextImg.src;
