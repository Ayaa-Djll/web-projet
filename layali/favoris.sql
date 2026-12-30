-- Bonus : a donner à Personne 1
CREATE TABLE favoris (
  id_user int(11) NOT NULL,
  id_produit int(11) NOT NULL,
  PRIMARY KEY (id_user, id_produit),
  FOREIGN KEY (id_user) REFERENCES utilisateur (id_user),
  FOREIGN KEY (id_produit) REFERENCES produit (id_produit)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
