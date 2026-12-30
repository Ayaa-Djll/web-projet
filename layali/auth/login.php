<?php
require __DIR__ . '/../includes/helpers.php';//jbna ficher helpers require (khdmna b require mchi b incloude bach ida masabch ficher yhbs) dir :ta3 path
exigerPost();//verifie que la requete HTTP utilise la methode POST

$email = champ('email');//var email champ jib val
$mdp   = $_POST['mot_de_passe'] ?? '';//ida kan mdp fargh la val par defaut hya '  '
if (!$email || !is_string($mdp) || !$mdp) repondre(['erreur' => 'E-mail et mot de passe obligatoires'], 400);
//ida kan email OR fargh mdp mchi string OR mdp fargh afich message erreur

// 1. Nhawsou 3la le compte (PhpDataObject)
$req = $pdo->prepare('SELECT id_user, nom, password, role FROM utilisateur WHERE email = ?');// rechercher user a partir de sont email prepare(prepare la requete sql)
$req->execute([$email]); // nhto email    execute(execute la requete avec les parametres)
$user = $req->fetch(PDO::FETCH_ASSOC);//pdo::trja3 val associative array fetch(ramene la ligne de resultat de bd )

// 2. Vérification (même message : ma n9olouch ina wahed ghalet)
if (!$user || !password_verify($mdp, $user['password'])) //ida makach user f bd yatina OR mdp ghalt false
    repondre(['erreur' => 'E-mail ou mot de passe incorrect'], 401); //401 ma3lomat dokhol ghalta 
if ($user['role'] !== 'client') //verifier rol
    repondre(['erreur' => 'Accès réservé aux clients'], 403);//403 ma andoch acces de partisipation

// 3. Session (en utilisant session pour le site sait quil sagit du meme user f les pages lokhrin)
session_regenerate_id(true); //true =supprimer les anciennes donnees de session
$_SESSION['user_id'] = $user['id_user'];//sauvegarder id
$_SESSION['role']    = $user['role'];//sauvegarder le rol (pou les acces)

repondre(['message' => 'Bienvenue ' . $user['nom']]);//risala bli njah f login
