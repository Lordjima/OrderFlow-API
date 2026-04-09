/**
 * ÉTAPE 8 — Test de performance K6
 *
 * Objectif :
 * simuler plusieurs utilisateurs qui créent des commandes.
 *
 * À installer séparément :
 * https://k6.io/
 *
 * Exécution :
 * k6 run performance/k6_test.js
 *
 * TODO :
 * 1. Importer http depuis k6/http
 * 2. Importer check et sleep depuis k6
 * 3. Définir options
 *    - vus
 *    - duration
 *    - thresholds
 * 4. Faire une requête POST vers /orders
 * 5. Vérifier le status 200
 *
 * Exemple de structure :
 *
 * export const options = {
 *   vus: 10,
 *   duration: '10s',
 * };
 *
 * export default function () {
 *   // requête ici
 * }
 *
 * Questions à traiter dans votre compte-rendu :
 * - différence entre moyenne et p95 ?
 * - différence entre load testing et stress testing ?
 * - quand utiliser des stages ?
 */
