class Coder {
    name;
    sailing;
    age;
    lang;
    secondLang;
    constructor(name, sailing, age, lang = 'TypeScript') {
        this.name = name;
        this.sailing = sailing;
        this.age = age;
        this.lang = lang;
        this.name = name;
        this.sailing = sailing;
        this.age = age;
        this.lang = lang;
    }
    getAge() {
        return `Hello I'm ${this.age} years old.`;
    }
}
const Fra = new Coder('Fra', true, 45);
console.log(Fra.getAge());
// console.log(Fra.age);
// console.log(Fra.lang);
class WebDev extends Coder {
    computer;
    constructor(computer, name, sailing, age) {
        super(name, sailing, age);
        this.computer = computer;
        this.computer = computer;
    }
    getLang() {
        return `I code in ${this.lang}`;
    }
}
const John = new WebDev('MacBook', 'John', true, 35);
console.log(John.getLang());
class Yachtsman {
    name;
    boatName;
    constructor(name, boatName) {
        this.name = name;
        this.boatName = boatName;
    }
    sails(action) {
        return `${this.name} ${action} the boat built by ${this.boatName}`;
    }
}
const Soldini = new Yachtsman('Giovanni Soldini', 'Ferrari');
console.log(Soldini.sails('sails'));
class Peeps {
    name;
    static count = 0;
    static getCount() {
        return Peeps.count;
    }
    id;
    constructor(name) {
        this.name = name;
        this.name = name;
        this.id = ++Peeps.count;
    }
}
const Jimmy = new Peeps('Jimmy');
const Steve = new Peeps('Steve');
const Amy = new Peeps('Amy');
const Frank = new Peeps('Frank');
console.log(Peeps.count);
console.log(Steve.id);
// getters & setters
class Bands {
    dataState;
    constructor() {
        this.dataState = [];
    }
    get data() {
        return this.dataState;
    }
    set data(value) {
        if (Array.isArray(value) && value.every((el) => typeof el === 'string')) {
            this.dataState = value;
            return;
        }
        else
            throw new Error('Param is not an array of strings.');
    }
}
const myBands = new Bands();
myBands.data = ['Napoli Centrale', 'Neil Young', 'Beatles', 'Queen'];
console.log(myBands.data);
myBands.data = [...myBands.data, 'ZZ Top'];
console.log(myBands.data);
// @ts-ignore
myBands.data = ['PFM', 5150];
export {};
//# sourceMappingURL=main.js.map