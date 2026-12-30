<?php
require __DIR__ . '/../includes/helpers.php';
$userId = exigerClient();   // l'id men la session mchi mn url psq y9dr ybdl url w ychof ta3 whdakhor ytha99 mn user 

$req = $pdo->prepare('SELECT c.id_commande, c.date_commande, c.montant_total, c.adresse_livraison,
                             c.statut, p.nom, l.quantite, l.prix_unitaire
                      FROM commande c
                      JOIN ligne_commande l ON l.id_commande = c.id_commande
                      JOIN produit p ON p.id_produit = l.id_produit
                      WHERE c.id_user = ?
                      ORDER BY c.id_commande DESC');
$req->execute([$userId]);
repondre($req->fetchAll(PDO::FETCH_ASSOC));//fetchAll(tjib kaml les commandes)
