"""
ÉTAPE 4 — Test unitaire

Objectif :
tester le service métier sans vraie base de données.

Idée :
remplacer le repository réel par un fake en mémoire.

Exemple de forme :

    class FakeRepo:
        def __init__(self):
            self.saved = []

        def save(self, item):
            self.saved.append(item)

TODO :
1. Créer FakeOrderRepository
2. Ajouter une liste interne pour mémoriser les objets sauvegardés
3. Instancier OrderService avec ce fake
4. Appeler create_order(...)
5. Vérifier :
   - user_id
   - product_id
   - quantity
   - nombre d'éléments sauvegardés

Question :
pourquoi ce test est-il rapide et stable ?
"""
