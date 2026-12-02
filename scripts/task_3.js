// Задание 3

const orderAmount = 3000;
const bonusBalance = 500;
const amountPurchases = 2;

const standardAccrualPercent = 5;
const increasedAccrualPercent = 15;
const frequentPurchaseBonusPercent = 5;

let finalAccrualPercent = increasedAccrualPercent;

if (amountPurchases >= 5) {
    finalAccrualPercent += frequentPurchaseBonusPercent;
}

console.log(`Процент от покупки: ${finalAccrualPercent}`);