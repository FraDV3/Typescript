class Coder {
  secondLang!: string;

  constructor(
    public readonly name: string,
    public sailing: boolean,
    private age: number,
    protected lang: string = 'TypeScript'
  ) {
    this.name = name;
    this.sailing = sailing;
    this.age = age;
    this.lang = lang;
  }

  public getAge() {
    return `Hello I'm ${this.age} years old.`;
  }
}

const Fra = new Coder('Fra', true, 45);

console.log(Fra.getAge());
// console.log(Fra.age);
// console.log(Fra.lang);

class WebDev extends Coder {
  constructor(
    public computer: string,
    name: string,
    sailing: boolean,
    age: number
  ) {
    super(name, sailing, age);
    this.computer = computer;
  }

  public getLang() {
    return `I code in ${this.lang}`;
  }
}

const John = new WebDev('MacBook', 'John', true, 35);
console.log(John.getLang());
// console.log(John.age())
// console.log(John.lang())

interface Sailor {
  name: string;
  boatName: string;
  sails(action: string): string;
}

class Yachtsman implements Sailor {
  name: string;
  boatName: string;

  constructor(name: string, boatName: string) {
    this.name = name;
    this.boatName = boatName;
  }

  sails(action: string) {
    return `${this.name} ${action} the boat built by ${this.boatName}`;
  }
}

const Soldini = new Yachtsman('Giovanni Soldini', 'Ferrari');
console.log(Soldini.sails('sails'));

class Peeps {
  static count: number = 0;

  static getCount(): number {
    return Peeps.count;
  }

  public id: number;

  constructor(public name: string) {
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
  private dataState: string[];

  constructor() {
    this.dataState = [];
  }

  public get data(): string[] {
    return this.dataState;
  }

  public set data(value: string[]) {
    if (Array.isArray(value) && value.every((el) => typeof el === 'string')) {
      this.dataState = value;
      return;
    } else throw new Error('Param is not an array of strings.');
  }
}

const myBands = new Bands();
myBands.data = ['Napoli Centrale', 'Neil Young', 'Beatles', 'Queen'];
console.log(myBands.data);

myBands.data = [...myBands.data, 'ZZ Top'];
console.log(myBands.data)


// myBands.data = ['PFM', 5150]; // Error