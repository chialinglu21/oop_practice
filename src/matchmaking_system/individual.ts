import Habit from "./habit";

type Gender = "male" | "female";

export interface Coord {
  x: number;
  y: number;
}

export interface IndividualData {
  id: number;
  gender: string;
  age: number;
  intro: string;
  habits: { id: number; name: string }[];
  coord: Coord;
}

export default class Individual {
  #id!: number;
  #gender: Gender;
  #age!: number;
  #intro: string = "";
  #habits: Habit[] = [];
  #coord!: Coord;

  constructor(init: {
    id: number;
    gender: Gender;
    age: number;
    intro: string;
    habits: Habit[];
    coord: Coord;
  }) {
    this.id = init.id;
    this.#gender = init.gender;
    this.age = init.age;
    this.intro = init.intro;
    this.#habits = init.habits;
    this.coord = init.coord;
  }

  set id(id: number) {
    if (!id) throw Error("Invalid Individual ID");

    this.#id = id;
  }
  get id() {
    return this.#id;
  }

  get gender() {
    return this.#gender;
  }

  set age(age: number) {
    if (age < 18) throw Error("Individual age should > 18");
    this.#age = age;
  }
  get age() {
    return this.#age;
  }

  set intro(intro: string) {
    if (intro.length > 200) throw Error("Individual intro should be 0 ~ 200");

    this.#intro = intro;
  }
  get intro() {
    return this.#intro;
  }

  get habits() {
    return this.#habits.map((m) => m.name).concat(", ");
  }

  set coord(coord: Coord) {
    if (coord.x < -180 || coord.x > 180 || coord.y < -90 || coord.y > 90) {
      throw Error("Invalid Individual's coord");
    }

    this.#coord = coord;
  }
  get coord() {
    return { ...this.#coord };
  }

  static fromJSON(data: IndividualData) {
    return new Individual({
      id: data.id,
      gender: this.parseGender(data.gender),
      age: data.age,
      intro: data.intro,
      habits: data.habits.map((m) => Habit.fromJSON(m)),
      coord: data.coord,
    });
  }

  private static parseGender(gender: string): Gender {
    if (gender !== "male" && gender !== "female") {
      throw Error("Invalid Individual gender");
    }

    return gender;
  }
}
