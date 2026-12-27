<?php

echo "Введите первое число: ";
$a = (float) trim(fgets(STDIN));

echo "Введите второе число: ";
$b = (float) trim(fgets(STDIN));

$sum = $a + $b;

echo "$a + $b = $sum\n";