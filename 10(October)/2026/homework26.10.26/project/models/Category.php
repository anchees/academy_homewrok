<?php

class Category
{
    public $id;
    public $name;

    public static function all()
    {
        global $pdo;

        $stmt = $pdo->query("SELECT * FROM categories");

        return $stmt->fetchAll(PDO::FETCH_CLASS, self::class);
    }

    public static function find($id)
    {
        global $pdo;

        $stmt = $pdo->prepare(
            "SELECT * FROM categories WHERE id = ?"
        );

        $stmt->execute([$id]);

        $stmt->setFetchMode(PDO::FETCH_CLASS, self::class);

        return $stmt->fetch() ?: null;
    }
}
