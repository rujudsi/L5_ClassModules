// Дочерний класс: студент-заочник
import Student from './student.js';

export default class PartTimeStudent extends Student {
  #isEmployed; // boolean

  constructor(fullName, averageMark, isBudget, isEmployed) {
    super(fullName, averageMark, isBudget);
    this.#isEmployed = isEmployed;
  }

  get isEmployed() {
    return this.#isEmployed;
  }

  set isEmployed(value) {
    this.#isEmployed = value;
  }

  // приватный #transferToBudget у этого класса не объявляется и не используется,
  // поэтому переопределяем публичный метод
  transferToBudget() {
    throw new Error('Заочное отделение учится только платно');
  }

  show() {
    super.show();
    console.log(`         работает: ${this.#isEmployed ? 'да' : 'нет'}`);
  }

  delete() {
    super.delete();
    this.#isEmployed = null;
  }

  static clone(source) {
    return new PartTimeStudent(
      source.fullName,
      source.averageMark,
      source.isBudget,
      source.isEmployed
    );
  }
}
