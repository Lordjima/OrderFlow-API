# ÉTAPE 9 — Sécurité avec OWASP ZAP

## Objectif
Scanner l'API locale et identifier des points faibles.

## À faire
1. Lancer l'API en local
2. Ouvrir ZAP
3. Faire au minimum un scan passif
4. Noter les alertes remontées

## Chercher en priorité
- headers de sécurité absents
- endpoints exposés
- informations techniques trop visibles
- paramètres non contrôlés

## Mini compte-rendu attendu
Pour chaque alerte trouvée :
- nom de l'alerte
- niveau de criticité
- où elle apparaît
- proposition de correction

## Questions
- différence entre scan passif et scan actif ?
- pourquoi parle-t-on de shift-left security ?
- pourquoi faut-il intégrer ce type de vérification tôt ?
