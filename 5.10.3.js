let userName = prompt(`Введите свое имя`);
let BrthYear = +prompt(`Введите год рождения`);
let currentYear= new Date().getFullYear();
alert(`${userName}: ${currentYear - BrthYear}`);