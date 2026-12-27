<?php

require_once __DIR__ . "/database.php";
require_once __DIR__ . "/models/Category.php";
require_once __DIR__ . "/models/Post.php";
require_once __DIR__ . "/models/User.php";

$categories = Category::all();

echo "Все категории:" . PHP_EOL;
print_r($categories);

$category = Category::find(2);

echo "Категория с ID = 2:" . PHP_EOL;
print_r($category);
