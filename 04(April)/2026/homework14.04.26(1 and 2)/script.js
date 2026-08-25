const task20 = document.querySelector("#task20");
task20.addEventListener("click", function () {
    const number = Number(prompt("Введите кол-во секунд:"));
    const hours = Math.floor(number / 3600);
    const minutes = Math.floor((number % 3600) / 60);
    const seconds = number % 60;
    alert(`Введено секунд: ${number}\n` +
        `ЧЧ:ММ:СС -> ${hours}:${minutes}:${seconds}`);
});

const task24 = document.querySelector("#task24");
task24.addEventListener("click", function () {
    const ch1 = Number(prompt("Введите число 1:"));
    const ch2 = Number(prompt("Введите число 2:"));
    const znak = prompt("Введите знак (+, -, *, /):");
    if (znak === "+") {
        alert(`Результат: ${ch1 + ch2}`);
    } else if (znak === "-") {
        alert(`Результат: ${ch1 - ch2}`);
    } else if (znak === "*") {
        alert(`Результат: ${ch1 * ch2}`);
    } else if (znak === "/") {
        if (ch2 === 0) {
            alert("деление на ноль!");
        } else {
            alert(`Результат: ${ch1 / ch2}`);
        }
    } else {
        alert("неверный знак!");
    }
});

const task25 = document.querySelector("#task25");
task25.addEventListener("click", function () {
    const ch = Number(prompt("Введите число:"));
    let tab = "";
    for (let i = 1; i <= 10; i++) {
        tab += `${ch} * ${i} = ${ch * i}\n`;
    }
    alert(tab);
});

const task27 = document.querySelector("#task27");
task27.addEventListener("click", function () {
    const ch = Number(prompt("Введите число 1-7:"));
    const week = ["Monday", "Tuesday", "Wednesday", 
        "Thursday", "Friday", "Saturday", "Sunday"];
    alert(week[ch - 1]);
});

const task31 = document.querySelector("#task31");
task31.addEventListener("click", function () {
   const ch = prompt("Введите числа через пробел:");
   const numbers = ch.split(" ").map(Number);
   let min = numbers[0], max = numbers[0];
   for (let i = 1; i < numbers.length; i++) {
       if (numbers[i] < min) {
           min = numbers[i];
       }
       if (numbers[i] > max) {
           max = numbers[i];
       }
   }
   alert(`Минимум: ${min}, Максимум: ${max}`);
});

const task33 = document.querySelector("#task33");
task33.addEventListener("click", function () {
    const ch = prompt("Введите дробь в формате a/b:");
    const [num, den] = ch.split("/").map(Number);
    alert('Сложение: ' + (num + den) + '\n' +
          'Вычитание: ' + (num - den) + '\n' +
          'Умножение: ' + (num * den) + '\n' +
          'Деление: ' + (num / den));
});

const task36 = document.querySelector("#task36");
task36.addEventListener("click", function () {
    let str = prompt("Введите строку:");
    const sokr = Number(prompt("Введите кол-во символов для сокращения:"));
    let result = "";
    for (let i = 0; i < str.length - sokr; i++) {
        result += str[i];
    }
    alert(result + "...");
});

const task28 = document.querySelector("#task28");
function numberToText(number) {
    const ones = [
    "", "один", "два", "три", "четыре",
    "пять", "шесть", "семь", "восемь", "девять"
  ];

    const teens = [
    "десять", "одиннадцать", "двенадцать", "тринадцать",
    "четырнадцать", "пятнадцать", "шестнадцать",
    "семнадцать", "восемнадцать", "девятнадцать"
  ];

    const tens = [
    "", "", "двадцать", "тридцать", "сорок",
    "пятьдесят", "шестьдесят", "семьдесят",
    "восемьдесят", "девяносто"
  ];

    if (number < 10 || number > 99) {
        return "Введите двузначное число от 10 до 99";
    }

    if (number >= 10 && number <= 19) {
        return teens[number - 10];
    }

    const ten = Math.floor(number / 10);
    const one = number % 10;

    return `${tens[ten]} ${ones[one]}`.trim();
}
task28.addEventListener("click", function () {
    const number = Number(prompt("Введите двузначное число:"));

    alert(numberToText(number));
});

const task32 = document.querySelector("#task32");
function checkSpam(text) {
  const spamWords = [
    "100%",
    "бесплатно",
    "увеличение продаж",
    "только сегодня",
    "не удаляйте"
  ];

    const lowerText = text.toLowerCase();

    return spamWords.some(function (word) {
    return lowerText.includes(word);
  });
}
task32.addEventListener("click", function () {
    const text = prompt("Введите текст для проверки:");

    if (checkSpam(text)) {
        alert("Это спам!");
    } else {
        alert("Не спам");
    }
});

const task362 = document.querySelector("#task362");
function findLongestWord(text) {
  const words = text.trim().split(/\s+/);

  let longestWord = words[0];

  for (let i = 1; i < words.length; i++) {
    if (words[i].length > longestWord.length) {
      longestWord = words[i];
    }
  }

  return longestWord;
}
task362.addEventListener("click", function () {
  const text = prompt("Введите предложение:");

  const longestWord = findLongestWord(text);

  alert(`Самое длинное слово: ${longestWord}`);
});

const auditoriums = [
  {
    name: "101",
    seats: 15,
    faculty: "Информатика"
  },
  {
    name: "205",
    seats: 20,
    faculty: "Экономика"
  },
  {
    name: "103",
    seats: 10,
    faculty: "Информатика"
  },
  {
    name: "302",
    seats: 18,
    faculty: "Дизайн"
  },
  {
    name: "201",
    seats: 12,
    faculty: "Экономика"
  }
];

function showAuditoriums(list) {
  let result = "";

  for (let i = 0; i < list.length; i++) {
    result +=
      `Аудитория: ${list[i].name}\n` +
      `Мест: ${list[i].seats}\n` +
      `Факультет: ${list[i].faculty}\n\n`;
  }

  alert(result);
}

function getAuditoriumsByFaculty(faculty) {
  return auditoriums.filter(function (auditorium) {
    return auditorium.faculty.toLowerCase() === faculty.toLowerCase();
  });
}

function getAuditoriumsForGroup(group) {
  return auditoriums.filter(function (auditorium) {
    return (
      auditorium.faculty.toLowerCase() === group.faculty.toLowerCase() &&
      auditorium.seats >= group.students
    );
  });
}

function sortBySeats() {
  return [...auditoriums].sort(function (a, b) {
    return a.seats - b.seats;
  });
}

function sortByName() {
  return [...auditoriums].sort(function (a, b) {
    return a.name.localeCompare(b.name);
  });
}

document.querySelector("#task25All").addEventListener("click", function () {
  showAuditoriums(auditoriums);
});

document.querySelector("#task25Faculty").addEventListener("click", function () {
  const faculty = prompt("Введите название факультета:");
  const result = getAuditoriumsByFaculty(faculty);

  if (result.length === 0) {
    alert("Аудитории не найдены.");
  } else {
    showAuditoriums(result);
  }
});

document.querySelector("#task25Group").addEventListener("click", function () {
  const group = {
    number: prompt("Введите номер группы:"),
    students: Number(prompt("Введите количество студентов:")),
    faculty: prompt("Введите факультет:")
  };

  const result = getAuditoriumsForGroup(group);

  if (result.length === 0) {
    alert(`Для группы ${group.number} подходящих аудиторий нет.`);
  } else {
    showAuditoriums(result);
  }
});

document.querySelector("#task25Seats").addEventListener("click", function () {
  showAuditoriums(sortBySeats());
});

document.querySelector("#task25Name").addEventListener("click", function () {
  showAuditoriums(sortByName());
});


let array1 = [];
let array2 = [];

function createRandomArray() {
  const array = [];

  for (let i = 0; i < 5; i++) {
    array.push(Math.floor(Math.random() * 10) + 1);
  }

  return array;
}

function unionArrays(firstArray, secondArray) {
  return [...new Set([...firstArray, ...secondArray])];
}

function commonElements(firstArray, secondArray) {
  return [...new Set(
    firstArray.filter(function (item) {
      return secondArray.includes(item);
    })
  )];
}

function differenceArrays(firstArray, secondArray) {
  return [...new Set(
    firstArray.filter(function (item) {
      return !secondArray.includes(item);
    })
  )];
}

function showArrays(result) {
  alert(
    `Первый массив: ${array1.join(", ")}\n` +
    `Второй массив: ${array2.join(", ")}\n\n` +
    `Результат: ${result.join(", ")}`
  );
}

document.querySelector("#task27Create").addEventListener("click", function () {
  array1 = createRandomArray();
  array2 = createRandomArray();

  alert(
    `Первый массив: ${array1.join(", ")}\n` +
    `Второй массив: ${array2.join(", ")}`
  );
});

document.querySelector("#task27Union").addEventListener("click", function () {
  showArrays(unionArrays(array1, array2));
});

document.querySelector("#task27Common").addEventListener("click", function () {
  showArrays(commonElements(array1, array2));
});

document.querySelector("#task27Difference").addEventListener("click", function () {
  showArrays(differenceArrays(array1, array2));
});