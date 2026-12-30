<?php
require __DIR__ . '/../includes/helpers.php'; //appler  fichier bach nst3Mlo function li fih (DIR tatina path el hali)
exigerPost();

// 1. Nrécupériw les champs
$nom       = champ('nom');
$prenom    = champ('prenom');
$email     = champ('email');
$mdp       = $_POST['mot_de_passe'] ?? '';//??ma3naha ida kan mdp fargh natolo ' '
$confirm   = $_POST['confirmation'] ?? '';
$adresse   = champ('adresse');
$telephone = champ('telephone');

// 2. Validation côté serveur
if (!$nom || !$prenom || !$email || !$mdp || !$confirm || !$adresse || !$telephone)// les chaps sont pas vide
    repondre(['erreur' => 'Tous les champs sont obligatoires'], 400);
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) //FILTER_VALIDATE_EMAIL(verifier format email) W filter_var(fun tsmah b taha9o9 m bayanat)
    repondre(['erreur' => 'E-mail invalide'], 400);
if (!is_string($mdp) || strlen($mdp) < 8)//mdp lazm ykon string w atwal mn 8  strlen (longueur d une chaine )
    repondre(['erreur' => 'Mot de passe : 8 caractères minimum'], 400);
if ($mdp !== $confirm) //mdp w confirmation lawm ykono kifkif
    repondre(['erreur' => 'Les mots de passe ne correspondent pas'], 400);

// 3. Wach l'e-mail déjà kayen ?
$req = $pdo->prepare('SELECT id_user FROM utilisateur WHERE email = ?');// pdo hya li tkhlina ndiro connexion a la base de donne
$req->execute([$email]); // n3awdo ? b email 
if ($req->fetch()) repondre(['erreur' => 'Cet e-mail est déjà utilisé'], 409);//409 conflict fetch (dans se cas ida masabtvh m3lomat tatina false  so if ghalt m3naha hada email jdid)

// 4. Hashage (cryptage)w enregistrement (role = client, ma yjich men l formulaire ythadd mn server)
$hash = password_hash($mdp, PASSWORD_DEFAULT);

//ajouter
$req = $pdo->prepare('INSERT INTO utilisateur (nom, prenom, email, password, adresse, telephone, role) 
                      VALUES (?, ?, ?, ?, ?, ?, ?)');// rah nba3to 7 val
$req->execute([$nom, $prenom, $email, $hash, $adresse, $telephone, 'client']);// execute insert

repondre(['message' => 'Compte créé avec succès'], 201);



// pdo hya li tkhlina ndiro connexion a la base de donne