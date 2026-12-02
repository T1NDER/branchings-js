// Задание 1

const username = 'Vova';
const balance = 90;

if (username === 'admin') {
    console.log('Администратор')
} else if (username === '') {
    console.log('Гость')
} else {
    if (balance > 1000 && balance < 5000) {
        console.log('Постоянный покупатель')
    } else {
        console.log('Вип-клиент')
    }
}