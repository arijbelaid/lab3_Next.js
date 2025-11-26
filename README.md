🚀 NXApp - Next.js Part I
----

Ce projet est un exemple de développement Full Stack utilisant Next.js.
Il couvre les bases du projet, le routage, le partage de données parent-enfant, et les appels API.

🎯 Objectifs du projet
-----

Installer et configurer un projet Next.js.

Comprendre la structure du projet et les fichiers clés.

Créer une barre de navigation et gérer le routage.

Partager des données entre composants parent et enfant.

Faire des appels à une API externe et afficher les résultats.

📌 Étapes principales
----
1️⃣ Configuration du projet
----

Installer Node.js et vérifier la version.

Créer un projet Next.js avec npx create-next-app.

Lancer le serveur de développement pour tester le projet.

Créer un fichier CSS global pour les styles applicables à toutes les pages.

2️⃣ Structure du projet
----

Le dossier src/app contient toutes les pages et composants.

Chaque page principale est représentée par un fichier page.tsx.

Les composants comme Header, Child et Products sont importés dans les pages.

Les fichiers globals.css ou page.tsx permettent de gérer le style et le contenu de chaque page.

3️⃣ Routage des pages
----

Créer un composant Header pour la barre de navigation.

Ajouter des liens vers les pages Home, Login et Contact.

Ajouter des boutons sur la page d’accueil pour naviguer vers Login ou Contact en utilisant le routeur côté client.

4️⃣ Paramètres de route
---

Créer des routes dynamiques pour accéder à une page avec un ID (ex : /contact/123).

Afficher l’ID dans la page Contact pour chaque route dynamique.

5️⃣ Partage de données Parent → Enfant
---

Créer un composant Child pour afficher des données reçues du parent.

Le parent transmet un tableau de valeurs au composant enfant.

L’enfant affiche la liste de manière dynamique.

6️⃣ Appels API
-----
Créer un composant Products pour récupérer des données depuis une API externe.

Afficher le titre et la description du produit dans le composant.

Intégrer le composant Products dans la page d’accueil.
