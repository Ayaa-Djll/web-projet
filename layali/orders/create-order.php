<?php
require __DIR__ . '/../includes/helpers.php';
exigerPost();//ntha9o mn user w la methode
$userId = exigerClient();

$adresse = champ('adresse'); //njibo adresse ta3o
// panier = texte JSON : [{"id":1,"quantite":2}]
$panier = json_decode(champ('panier'), true);//json_decode thawl json l php true 3la chakl associative arrays
if (!$adresse || !is_array($panier) || !$panier) repondre(['erreur' => 'Panier ou adresse manquant'], 400);
               //ma thawlch l array
// 1. Vérifier les quantités (w njam3ou le même produit)
$articles = [];//crer une matrice vide dans la quelle nous stockon les pod apr la virification
foreach ($panier as $ligne) {
    $id  = filter_var($ligne['id'] ?? null, FILTER_VALIDATE_INT); //mn koul ligne mn panier yjiblna id prod
    $qte = filter_var($ligne['quantite'] ?? null, FILTER_VALIDATE_INT); //mn koul ligne mn panier yjiblna quantite
    if (!$id || !$qte || $qte < 1) repondre(['erreur' => 'Panier invalide'], 400);
    $articles[$id] = ($articles[$id] ?? 0) + $qte;
    //n3amro les articles ida prod t3awd 2 fois nJm3o quantite id 3 ==> 7 quantite
}

try {
    $pdo->beginTransaction();   // ya kolch yetsajjel, ya walou prix commande mis ajoue stock validation

    // 2. Prix w stock men MySQL (machi men le navigateur !)
    $total  = 0;
    $lignes = [];
    $select = $pdo->prepare('SELECT prix, stock FROM produit WHERE id_produit = ? FOR UPDATE');//for update encas 2 habo ychro prod f nfs wa9t w hna andna 1 f stock
    foreach ($articles as $id => $qte) { //id 3 ==> 7 quantite
        $select->execute([$id]);
        $p = $select->fetch(PDO::FETCH_ASSOC);//njibo les info 3la chakl associatif array
        if (!$p || $p['stock'] < $qte) {
            $pdo->rollBack(); //anuller tout les modifications effectuees pendant une transacton non valide et remmet la bd dans son etat initial
            repondre(['erreur' => "Stock insuffisant ou produit introuvable (id $id)"], 409);
        }
        $total += $p['prix'] * $qte;
        $lignes[] = [$id, $qte, $p['prix']];
    }

    // 3. ajouter commande
    $req = $pdo->prepare('INSERT INTO commande (id_user, montant_total, adresse_livraison) VALUES (?, ?, ?)');
    $req->execute([$userId, $total, $adresse]);
    $commandeId = $pdo->lastInsertId();// njibo id ta3 last commande w nhtoh f commandeId

    // 4. ligne_commande + mise à jour du stock
    $insert = $pdo->prepare('INSERT INTO ligne_commande (id_commande, id_produit, quantite, prix_unitaire) VALUES (?, ?, ?, ?)');
    $stock  = $pdo->prepare('UPDATE produit SET stock = stock - ? WHERE id_produit = ?');
    foreach ($lignes as [$id, $qte, $prix]) {
        $insert->execute([$commandeId, $id, $qte, $prix]);
        $stock->execute([$qte, $id]);
    }

    $pdo->commit();             //confirmer la validation
    repondre(['message' => 'Commande enregistrée', 'commande_id' => $commandeId, 'total' => $total], 201);
} catch (PDOException $e) { //erreur dans bd 
    if ($pdo->inTransaction()) $pdo->rollBack();   // annulation
    error_log($e->getMessage());
    repondre(['erreur' => 'Erreur lors de la commande'], 500);
}
