let username = "Богдан";
let bonusBalance = 1000;

console.log("Пользователь: " + username);
console.log("Баланс: " + bonusBalance);

const pointsPerPurchase = 50;
const burnPerDay = 3;
let numberOfPurchases = 4;
let earnedPoints = numberOfPurchases * pointsPerPurchase;
let burnedPoints = 7 * burnPerDay;
let finalBalance = bonusBalance + earnedPoints - burnedPoints;

console.log();
console.log("Итоговый баланс через 7 дней: " + finalBalance);
