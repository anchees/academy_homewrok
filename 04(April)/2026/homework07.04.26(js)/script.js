const task101 = document.querySelector("#task101");
const task81 = document.querySelector("#task81");
const task13 = document.querySelector("#task13");
const task14 = document.querySelector("#task14");
const task17 = document.querySelector("#task17");
const task18 = document.querySelector("#task18");
const task4 = document.querySelector("#task4");
const task5 = document.querySelector("#task5");
const task6 = document.querySelector("#task6");
const task82 = document.querySelector("#task82");
const task102 = document.querySelector("#task102");
const task11 = document.querySelector("#task11");

task11.addEventListener("click", function () {
    const text = prompt("Введите текст:");

    const randomNumber = Math.floor(Math.random() * 5) + 1;
    const stars = "*".repeat(randomNumber);

    const result = stars + text + stars;

    alert(`Результат: ${result}`);
});

task102.addEventListener("click", function () {
    const number = Number(prompt("Введите число от 0 до 9:"));
    if (number == 0) {
        alert(")");
    } else if (number == 1) {
        alert("!");
    } else if (number == 2) {
        alert("@");
    } else if (number == 3) {
        alert("#");
    } else if (number == 4) {
        alert("$");
    } else if (number == 5) {
        alert("%");
    } else if (number == 6) {
        alert("^");
    } else if (number == 7) {
        alert("&");
    } else if (number == 8) {
        alert("*");
    } else if (number == 9) {
        alert("(");
    }
});

task82.addEventListener("click", function () {
    const str1 = prompt("Введите первую строку:");
    const str2 = prompt("Введите вторую строку:");
    const len1 = Number(str1.length);
    const len2 = Number(str2.length);
    if (len1 > len2) {
        alert(len1 - len2);
    } else if (len2 > len1) {
        alert(len2 - len1);
    } else {
        alert(`0`);
    }
});

task6.addEventListener("click", function () {
    const input = prompt("Введите пятизначное число:");
    const number = Number(input);

    console.log(`Тип данных: ${typeof number}`);

    const lastDigit = input.slice(-1);
    const otherDigits = input.slice(0, -1);

    const movedNumber = Number(lastDigit + otherDigits);

    alert(
        `Исходное число: ${number}\n` +
        `Полученное число: ${movedNumber}`
    );
});

task81.addEventListener("click", function () {
    const sum = Number(prompt("Введите сумму в кошельке:"));
    const cena = Number(prompt("Введите цену 1-ой шоколадки:"));
    const count = Math.floor(sum / cena);
    alert(`Вы можете купить ${count} шоколадок`);

});

task101.addEventListener("click", function () {
    const firstNumber = Number(prompt("Введите первое число:"));
    const secondNumber = Number(prompt("Введите второе число:"));
    const average = (firstNumber + secondNumber) / 2;
    alert(`Среднее арифметическое чисел ${firstNumber} и ${secondNumber} равно: ${average}`);
});

task13.addEventListener("click", function () {
    const number = Number(prompt("Введите трехзначное число:"));
    const otvet = Math.floor(number / 10) % 10;
    alert(`Вторая цифра числа ${number} равна: ${otvet}`);
});

task14.addEventListener("click", function () {
    const zp = 30000;
    const obsh = Number(prompt("Введите общую сумму продаж:"));
    alert(`Ваша зарплата составит: ${zp + obsh * 0.12}`); 
});

task17.addEventListener("click", function () {
    const number = Number(prompt("Введите вещественное число:"));

    const integerPart = Math.trunc(number);
    const fractionalPart = number - integerPart;

    alert(
        `Введено число: ${number}\n` +
        `Целая часть: ${integerPart}\n` +
        `Дробная часть: ${fractionalPart.toFixed(4)}`
    );
});

task18.addEventListener("click", function () {
    const number = Number(prompt("Введите кол-во секунд:"));
    const hours = Math.floor(number / 3600);
    const minutes = Math.floor((number % 3600) / 60);
    const seconds = number % 60;
    alert(`Введено секунд: ${number}\n` +
        `ЧЧ:ММ:СС -> ${hours}:${minutes}:${seconds}`);
});

task4.addEventListener("click", function () {
    const number = 12345;

    const dataType = typeof number;
    const charactersCount = String(number).length;

    console.log(`Число: ${number}`);
    console.log(`Тип данных: ${dataType}`);
    console.log(`Количество знаков: ${charactersCount}`);
});

task5.addEventListener("click", function () {
    const input = prompt("Введите трёхзначное число:");
    const number = Number(input);

    console.log(`Тип данных: ${typeof number}`);

    const reversed = input.split("").reverse().join("");

    alert(
        `Число: ${number}\n` +
        `Число наоборот: ${reversed}`
    );
});

