<?php
// GET = afficher ; POST action=ajouter ou retirer
require __DIR__ . '/../includes/helpers.php'; //appler  fichier bach nst3Mlo function li fih (DIR tatina path el hali)
$userId = exigerClient();//verifier que user et connecte et son role est client ida kolch shih yrja3 id user

if ($_SERVER['REQUEST_METHOD'] === 'GET') { //naw3 talab http
    $req = $pdo->prepare('SELECT p.id_produit AS id, p.nom, p.marque, p.prix, p.image
                          FROM favoris f JOIN produit p ON p.id_produit = f.id_produit
                          WHERE f.id_user = ?');
    $req->execute([$userId]);
    repondre($req->fetchAll(PDO::FETCH_ASSOC));//fetchall(jibkaml nataij machi 1) repondre(trja3 les infi 3la chakl json)
}

exigerPost();//verifier si la demande est post
$produitId = filter_var(champ('produit_id'), FILTER_VALIDATE_INT);
$action    = champ('action');// ajouter ou retirer
if (!$produitId) repondre(['erreur' => 'Produit invalide'], 400);//id prod invalid

if ($action === 'ajouter') {
    
    // IGNORE + clé primaire (id_user, id_produit) = pas de doublons
    $pdo->prepare('INSERT IGNORE INTO favoris (id_user, id_produit) VALUES (?, ?)') //ignore = évite qu’un même client ajoute plusieurs fois le même produit à ses favoris
        ->execute([$userId, $produitId]);
    repondre(['message' => 'Ajouté aux favoris']);
}
if ($action === 'retirer') {
    $pdo->prepare('DELETE FROM favoris WHERE id_user = ? AND id_produit = ?')
        ->execute([$userId, $produitId]);
    repondre(['message' => 'Retiré des favoris']);
}
repondre(['erreur' => 'Action inconnue'], 400);
