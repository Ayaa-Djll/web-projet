<?php

$host = "127.0.0.1;port=8889";//@server
$dbname = "layali";
$username = "root";
$password = "root";//mdp sql

try { //etablir une connexion
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION); //bach ida sra error f sql or connexton yatina exception
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);//njibo dara 3la chakl tableau assosiatif kima 9olna f log in
} catch (PDOException $e) {
    error_log($e->getMessage());
    exit("Connexion indisponible.");
}

//PDO obj de connexion bd 