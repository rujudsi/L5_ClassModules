import PartTimeStudent from './partTimeStudent.js';

const ivanov = new PartTimeStudent('Иванов Иван Иванович', 4.5, true, false);
const petrova = new PartTimeStudent('Петрова Анна Сергеевна', 3.8, false, true);

const students = [ivanov, petrova];
students.forEach((student) => student.show());

console.log('copy() вернул ту же ссылку:', ivanov.copy() === ivanov);
console.log('clone() вернул новый объект:', PartTimeStudent.clone(ivanov) === ivanov);

// для демонстрации в консоли браузера (на работу класса не влияет)
window.students = students;
