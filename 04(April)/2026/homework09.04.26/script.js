const task2 = document.querySelector('#task2'), task3 = document.querySelector('#task3'), 
      task4 = document.querySelector('#task4'), task5 = document.querySelector('#task5'), 
      task6 = document.querySelector('#task6'), task7 = document.querySelector('#task7'), 
      task8 = document.querySelector('#task8'), task9 = document.querySelector('#task9'), 
      task10 = document.querySelector('#task10'), task13 = document.querySelector('#task13');


task2.addEventListener('click', function() {
    const ch = prompt('Введите трехзначное число:');
    if (ch[0]== ch[2] || ch[0]== ch[1] || ch[1]== ch[2]) {
        alert('Есть одинаковые цифры.');
    } else {
        alert('Нет одинаковых цифр.');
    }
});

task3.addEventListener('click', function() {
    const god = prompt('Введите год:');
    if (god % 4 == 0 && god % 100 != 0 || god % 400 == 0) {
        alert('Год високосный.');
    } else {
        alert('Год не високосный.');
    }
});

task4.addEventListener('click', function() {
    const ch = prompt('Введите пятизначное число:');
    if (ch[0]== ch[4] && ch[1]== ch[3]) {
        alert('Число палиндромом.');
    } else {
        alert('Число не палиндромом.');
    }
});

const back5 = document.querySelector("#back5"),restart5 = document.querySelector("#restart5"), 
    eur = document.querySelector("#eur"), uan = document.querySelector("#uan"),
    azn = document.querySelector("#azn"),  main = document.querySelector("#main"),
    t5page = document.querySelector("#task5page");
let usdAmount;

task5.addEventListener("click", function () {
    main.style.display = "none";
    t5page.style.display = "block";
    usdAmount = prompt("Введите сумму в USD для конвертации:");
});

eur.addEventListener("click", function () {
    const result = usdAmount * 1.5;
    alert(`${usdAmount} USD = ${result.toFixed(2)} EUR`);
});

uan.addEventListener("click", function () {
    const result = usdAmount * 2;
    alert(`${usdAmount} USD = ${result.toFixed(2)} UAN`);
});

azn.addEventListener("click", function () {
    const result = usdAmount * 2.5;
    alert(`${usdAmount} USD = ${result.toFixed(2)} AZN`);
});

restart5.addEventListener("click", function () {
    const input = prompt("Введите новую сумму в USD:");

    if (input === null) {
        return;
    }

    usdAmount = Number(input);

    alert(`Новая сумма: ${usdAmount} USD`);
});

back5.addEventListener("click", function () {
    t5page.style.display = "none";
    main.style.display = "block";
});

task6.addEventListener('click', function() {
    const sum = prompt('Введите сумму покупок:');
    if (sum >= 200 && sum <= 300){
        alert('Скидка 3%, сумма к оплате: ' + (sum - sum * 0.03));
    } else if (sum > 300 && sum <= 500) {
        alert('Скидка 5%, сумма к оплате: ' + (sum - sum * 0.05));
    } else if (sum > 500) {
        alert('Скидка 7%, сумма к оплате: ' + (sum - sum * 0.07));
    } else {
        alert('Скидка 0%, сумма к оплате: ' + sum);
    }
});

task7.addEventListener('click', function() {
    const q1 = prompt('чему равно 4 * 4');
    let ball = 0;
    if (q1 == 16) {
        ball+=2;
    } else {
        ball+=1;
    }
    const q2 = prompt('чему равно 7 * 8');
    if (q2 == 56) {
        ball+=2;
    } else {
        ball+=1;
    }
    const q3 = prompt('чему равно 9 * 4');
    if (q3 == 36) {
        ball+=2;
    } else {
        ball+=1;
    }
    console.log('Количество баллов: ' + ball);
});

task8.addEventListener('click', function() {
    const vr = prompt('Введите время в формате чч:мм:сс');
    if (vr[0] == 2 && vr[1] > 3 || vr[0] > 2 || vr[3] > 5 || vr[6] > 5) {
        console.log('Некорректное время.');
    } else {
        console.log('Время корректно.');
    }
});

task9.addEventListener('click', function() {
    const x = prompt('Введите координату x:');
    const y = prompt('Введите координату y:');
    if (x < 0 && y > 0) {
        alert('Точка в 1-ой четверти.');
    } else if (x > 0 && y > 0) {
        alert('Точка в 2-ой четверти.');
    } else if (x > 0 && y < 0) {
        alert('Точка в 3-ей четверти.');
    } else if (x < 0 && y < 0) {
        alert('Точка в 4-ой четверти.');
    } else if (x == 0 && y != 0) {
        alert('Точка на оси y.');
    } else if (x != 0 && y == 0) {
        alert('Точка на оси x.');
    } else {
        alert('Точка в начале координат.');
    }
});

task10.addEventListener('click', function() {
    const mes = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь',
        'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'];
    const ch = prompt('Введите номер месяца:');
    if (ch >= 1 && ch <= 12) {
        alert('Месяц: ' + mes[ch - 1]);
    } else {
        alert('Некорректный номер месяца.');
    }
});

task13.addEventListener("click", function () {
    const login = prompt("Введите логин:");

    if (login === null) {
        alert("Отменено");
        return;
    }

    if (login === "Админ") {
        const password = prompt("Введите пароль:");

        if (password === null) {
            alert("Отменено");
        } else if (password === "Я главный") {
            alert("Здравствуйте!");
        } else {
            alert("Неверный пароль");
        }
    } else {
        alert("Я вас не знаю");
    }
});