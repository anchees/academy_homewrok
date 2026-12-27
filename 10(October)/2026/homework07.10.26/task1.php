<?php

function array_myMap($callback, $array) {
    $arr = [];

    foreach ($array as $value) {
        $arr[] = $callback($value);
    }

    return $arr;
}

$numbers = [1, 2, 3, 4, 5];

$result = array_myMap(function ($number) {
    return $number * 2;
}, $numbers);

print_r($result);