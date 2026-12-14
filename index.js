import { Professor } from './Professor.js';

const teachers = [
  new Professor('Иванов Иван Иванович', 15, true, true),
  new Professor('Петрова Анна Сергеевна', 4, false, false),
];

teachers.forEach((teacher) => {
  teacher.show();
});
