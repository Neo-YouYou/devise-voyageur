# Devise Voyageur - Convertisseur de Devises en Temps Réel

Une application web moderne et intuitive pour convertir les devises en temps réel, spécialement conçue pour les voyageurs.

![Devise Voyageur](./preview.png)

## 🌟 Fonctionnalités

- **Sélection de Devises Intuitive** : Choisissez parmi 20+ devises mondiales avec des drapeaux et noms complets
- **Taux de Change en Temps Réel** : Données actualisées automatiquement toutes les 5 minutes via l'API Exchange Rate
- **Conversions Rapides** : Affichage instantané des équivalents pour 1, 5, 10, 20 et 50 unités
- **Conversion Personnalisée** : Entrez n'importe quel montant pour une conversion immédiate
- **Interface Moderne** : Design sombre avec gradients vibrants et animations fluides
- **Responsive** : Parfaitement adapté aux mobiles, tablettes et ordinateurs
- **Échange Rapide** : Bouton pour inverser les devises en un clic

## 🚀 Démarrage Rapide

### Prérequis

Aucun prérequis ! L'application fonctionne directement dans le navigateur.

### Installation

1. Clonez ou téléchargez ce dossier
2. Ouvrez `index.html` dans votre navigateur web préféré

C'est tout ! L'application est prête à l'emploi.

### Utilisation Locale

Pour un meilleur développement, vous pouvez utiliser un serveur local :

```bash
# Avec Python 3
python -m http.server 8000

# Avec Node.js (npx)
npx serve

# Avec PHP
php -S localhost:8000
```

Puis ouvrez `http://localhost:8000` dans votre navigateur.

## 📱 Utilisation

1. **Sélectionnez votre devise de départ** dans le premier menu déroulant
2. **Sélectionnez votre devise d'arrivée** dans le second menu déroulant
3. **Consultez les conversions rapides** pour les montants courants (1, 5, 10, 20, 50)
4. **Entrez un montant personnalisé** dans le champ de saisie pour une conversion spécifique
5. **Utilisez le bouton d'échange** pour inverser rapidement les devises

### Raccourcis Clavier

- `Ctrl/Cmd + S` : Inverser les devises

## 🎨 Design

L'application utilise un design moderne avec :

- **Thème sombre** pour réduire la fatigue oculaire
- **Gradients vibrants** (bleu, violet, rose) pour un look moderne
- **Animations fluides** pour une expérience utilisateur agréable
- **Glassmorphisme** et effets de profondeur
- **Typographie moderne** avec les polices Inter et Outfit
- **Micro-interactions** au survol et au clic

## 🔧 Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Design moderne avec variables CSS, gradients, animations
- **JavaScript (Vanilla)** : Logique applicative sans dépendances
- **Exchange Rate API** : Données de taux de change en temps réel

## 📊 API Utilisée

L'application utilise l'API gratuite [ExchangeRate-API](https://www.exchangerate-api.com/) qui fournit :

- Taux de change actualisés quotidiennement
- Support de 160+ devises
- Pas d'authentification requise pour l'usage basique
- Limite : 1500 requêtes/mois (gratuit)

## 🌍 Devises Supportées

L'application supporte actuellement 20 devises principales :

- 🇪🇺 EUR - Euro
- 🇺🇸 USD - Dollar américain
- 🇬🇧 GBP - Livre sterling
- 🇯🇵 JPY - Yen japonais
- 🇨🇭 CHF - Franc suisse
- 🇨🇦 CAD - Dollar canadien
- 🇦🇺 AUD - Dollar australien
- 🇨🇳 CNY - Yuan chinois
- 🇮🇳 INR - Roupie indienne
- 🇧🇷 BRL - Real brésilien
- Et 10 autres...

## 📁 Structure du Projet

```
devise-voyageur/
├── index.html          # Structure HTML
├── style.css           # Styles et design
├── app.js              # Logique JavaScript
└── README.md           # Documentation
```

## 🔄 Fonctionnement

1. **Chargement initial** : L'application récupère les taux de change pour la paire EUR/USD
2. **Mise à jour automatique** : Les taux sont actualisés toutes les 5 minutes
3. **Changement de devise** : Nouvelle requête API lors du changement de devise
4. **Calculs locaux** : Les conversions sont calculées localement pour une réponse instantanée

## 🎯 Cas d'Usage

- **Voyageurs** : Estimer rapidement les prix dans votre devise
- **Touristes** : Comprendre les coûts locaux avant un achat
- **Professionnels** : Vérifier les taux de change pour des transactions
- **Étudiants** : Apprendre les conversions de devises

## 🚧 Améliorations Futures

- [ ] Mode hors ligne avec Service Worker
- [ ] Historique des conversions
- [ ] Graphiques d'évolution des taux
- [ ] Favoris de devises
- [ ] Calculatrice de frais bancaires
- [ ] Export des conversions en PDF
- [ ] Support de plus de devises
- [ ] Mode clair/sombre toggle

## 📝 Notes Importantes

- Les taux affichés sont **indicatifs** et peuvent varier selon les établissements financiers
- L'application nécessite une **connexion Internet** pour récupérer les taux actuels
- Les taux sont mis à jour **automatiquement** toutes les 5 minutes
- Aucune donnée personnelle n'est collectée ou stockée

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :

1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Commit vos changements
4. Push vers la branche
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est libre d'utilisation pour un usage personnel et éducatif.

## 👨‍💻 Auteur

Développé avec ❤️ pour les voyageurs du monde entier.

## 🙏 Remerciements

- [ExchangeRate-API](https://www.exchangerate-api.com/) pour les données de taux de change
- [Google Fonts](https://fonts.google.com/) pour les polices Inter et Outfit
- La communauté open source pour l'inspiration

---

**Bon voyage ! 🌍✈️**
