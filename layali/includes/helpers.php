<?php
// Fonctions communes : kol fichier y3ayet l had el fichier
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax']);
// ndiro HTTPONY f plast document.cookie pour la protection contre les attaques XSS 

session_start();//demarrer une nouvelle session ou recuperer une sessiion deja existante
require __DIR__ . '/../../config/database.php';   // fichier ta3 Personne 1 li fih BD: ya3tina $pdo 

// Trje3 réponse JSON l Front-end w tahbes lexecution
function repondre($data, $code = 200) {
    http_response_code($code);//3la hasb ra9m (code=200) tb3at message l front
    header('Content-Type: application/json; charset=utf-8'); //data de type json w codage utf-8
    echo json_encode($data, JSON_UNESCAPED_UNICODE);//nhawlo data mn php l json
    exit;//thabs lexcution ta3 la page li 3aytnalha fiha en cas kan message erreur
}

// Taqra champ men formulaire (POST)
function champ($nom) { //machi chrt nom y9de email
    $v = $_POST[$nom] ?? ''; //Post yjib var wydirha f v 
    return is_string($v) ? trim($v) : '';// trim(tnahi espace)
    //si string nahi espace w atini resultat snn atini ' '
}

function exigerPost() {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') repondre(['erreur' => 'Méthode POST obligatoire'], 405);
    //ida makanch naw3 talab b la methode post yatilo message 
}

// Ghir client connecté li ydouz ; trje3 l'id ta3o
function exigerClient() {
    if (!isset($_SESSION['user_id'])) repondre(['erreur' => 'Vous devez vous connecter'], 401);//taha9o9 ida hada user kayn
    // isset(verifi si var is not null)
    if ($_SESSION['role'] !== 'client') repondre(['erreur' => 'Accès réservé aux clients'], 403);
    return $_SESSION['user_id'];
}
