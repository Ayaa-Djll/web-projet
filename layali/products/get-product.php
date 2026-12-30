<?php
require __DIR__ . '/../includes/helpers.php';

// Exemple : get-product.php?id=3
$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
if (!$id) repondre(['erreur' => 'Identifiant invalide'], 400);

$req = $pdo->prepare('SELECT p.id_produit AS id, p.nom, p.marque, p.description, p.prix, p.image, p.stock,
                    p.contenance, c.nom AS categorie
             FROM produit p
             LEFT JOIN categorie c ON c.id_categorie = p.id_categorie
             WHERE p.id_produit = ?');
$req->execute([$id]);
$produit = $req->fetch(PDO::FETCH_ASSOC);

if (!$produit) repondre(['erreur' => 'Produit introuvable'], 404);
$produit['disponible'] = $produit['stock'] > 0;
repondre($produit);
