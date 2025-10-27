let userName = prompt("Введите свое имя");
let userBirthYear = prompt("Введите год рождения");
let currentYear= new Date().getFullYear();

if (userBirthYear % 10 === 1) {
    alert(`${userName}: ${currentYear - userBirthYear} год`);
} if (
  userBirthYear % 10 === 2 || 
  userBirthYear % 10 === 3 || 
  userBirthYear % 10 === 4
) {
    alert(`${userName}: ${currentYear - userBirthYear} года`);
} else {
    alert(`${userName}: ${currentYear - userBirthYear} лет`);
}