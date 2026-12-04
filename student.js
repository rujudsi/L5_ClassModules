// Родительский класс: Студент
export default class Student {
  #fullName; // string
  #averageMark; // number
  #isBudget; // boolean
  #deleted = false; // служебный флаг для delete()

  constructor(fullName, averageMark, isBudget) {
    this.#fullName = fullName;
    this.#averageMark = averageMark;
    this.#isBudget = isBudget;
  }

  get fullName() {
    this.#checkAlive();
    return this.#fullName;
  }

  set fullName(value) {
    this.#checkAlive();
    this.#fullName = value;
  }

  get averageMark() {
    this.#checkAlive();
    return this.#averageMark;
  }

  set averageMark(value) {
    this.#checkAlive();
    this.#averageMark = value;
  }

  get isBudget() {
    this.#checkAlive();
    return this.#isBudget;
  }

  set isBudget(value) {
    this.#checkAlive();
    this.#isBudget = value;
  }

  // условно-приватный метод: перевести студента на бюджет
  #transferToBudget() {
    this.#isBudget = true;
  }

  transferToBudget() {
    this.#checkAlive();
    this.#transferToBudget();
    return this;
  }

  show() {
    this.#checkAlive();
    console.log(
      `Студент: ${this.#fullName} | средний балл: ${this.#averageMark} | бюджет: ${this.#isBudget ? 'да' : 'нет'}`
    );
  }

  // ссылка на тот же экземпляр
  copy() {
    this.#checkAlive();
    return this;
  }

  // "удаление": объект помечается мёртвым
  delete() {
    this.#checkAlive();
    this.#fullName = null;
    this.#averageMark = null;
    this.#isBudget = null;
    this.#deleted = true;
  }

  // новый экземпляр, а не ссылка
  static clone(source) {
    return new this(source.fullName, source.averageMark, source.isBudget);
  }

  #checkAlive() {
    if (this.#deleted) {
      throw new Error('Объект удалён');
    }
  }
}
