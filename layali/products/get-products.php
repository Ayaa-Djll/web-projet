<?php
require __DIR__ . '/../includes/helpers.php';

// Liste ta3 les parfums disponibles (page Collection)
$req = $pdo->query('SELECT p.id_produit AS id, p.nom, p.marque, p.description, p.prix, p.image, p.stock,
                    p.contenance, c.nom AS categorie
             FROM produit p
             LEFT JOIN categorie c ON c.id_categorie = p.id_categorie
             WHERE p.stock > 0');
repondre($req->fetchAll(PDO::FETCH_ASSOC));
