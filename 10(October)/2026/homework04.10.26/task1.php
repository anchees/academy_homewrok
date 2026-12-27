<?php

for ($i = 0; $i <= 100; $i++) {
    $result = "";

    if ($i % 3 == 0) {
        $result .= "Fizz";
    }

    if ($i % 5 == 0) {
        $result .= "Buzz";
    }

    echo ($result === "" ? $i : $result) . PHP_EOL;
}