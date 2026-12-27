<?php

$a = $_POST["a"] ?? "";
$b = $_POST["b"] ?? "";
$operation = $_POST["operation"] ?? "";

$operations = ["+", "-", "*", "/"];

try {
    if (!is_numeric($a) || !is_numeric($b)) {
        throw new InvalidArgumentException();
    }

    if (!in_array($operation, $operations, true)) {
        throw new InvalidArgumentException();
    }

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
            $result = $a / $b;
            break;
    }
} catch (InvalidArgumentException | DivisionByZeroError $e) {
    $result = "error";
}

echo $result;