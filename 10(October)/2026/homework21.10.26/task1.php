<?php

echo "Введите первое число: ";
$a = trim(fgets(STDIN));

echo "Введите операцию (+, -, *, /): ";
$operation = trim(fgets(STDIN));

echo "Введите второе число: ";
$b = trim(fgets(STDIN));

if (!is_numeric($a) || !is_numeric($b)) {
    $result = "error";
} else {
    switch ($operation) {
        case "+":
            $result = $a + $b;
            break;

        case "-":
            $result = $a - $b;
            break;

        case "*":
            $result = $a * $b;
            break;

        case "/":
            try {
                $result = $a / $b;
            } catch (DivisionByZeroError $e) {
                $result = "error";
            }
            break;

        default:
            $result = "error";
    }
}

echo "Result: $result" . PHP_EOL;