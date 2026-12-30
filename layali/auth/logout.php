<?php
require __DIR__ . '/../includes/helpers.php';
exigerPost();//verifie que la requete HTTP utilise la methode POST
$_SESSION = [];          // nfarghou la session
session_destroy();       // w nmas7ouha
repondre(['message' => 'Déconnecté']);
