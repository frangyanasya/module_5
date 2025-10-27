
let brthYear = +prompt("Введите год рождения");

if (isNaN(brthYear) || brthYear === "" ) {
  alert("Видимо, вам кредит не нужен. Всего доброго.");
} 
else {
  brthYear = Number (brthYear);
  let currentYear= new Date().getFullYear();
  let age  = currentYear - brthYear;

  if (age < 18)  { alert ("Вам еще нет 18 лет, кредит не будет одобрен"); }
  else if (age > 65) { alert ("Кредит не будет одобрен лицам старше 65 лет"); }

  else {
let maxCredit = 0
if (age >= 18 && age <= 21) { maxCredit = 50000; }
else if (age >= 22 && age <= 35) { maxCredit = 400000; }
else if (age >= 36 && age <= 65) { maxCredit = 1000000; }

let credit = prompt (`Мы можем выдать вам максимум ${maxCredit} рублей. \n Введите сумму кратную 1000:`);
 if (!credit || isNaN(credit) || credit.trim() === "") {  alert("Видимо, вам кредит не нужен. Всего доброго.");}
else {credit = Number(credit)
if (credit > maxCredit) {alert (`Сумма превышена. Вам может быть одобрено максимум ${maxCredit} рублей.`);}
else if (credit % 1000 !== 0) {let roundedCredit = Math.floor (credit / 1000) * 1000; alert (`Вы ввели сумму, не кратную 1000. Мы можем выдать ${roundedCredit} рублей`);}
else {alert ("Кредит одобрен!");}
}
}
}


