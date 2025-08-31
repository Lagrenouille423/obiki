# Obiki - Jeu Mobile Narratif Interactif

Obiki est une application mobile interactive qui mélange jeu vidéo narratif et conversation avec une IA, destinée à un public de 18 à 35 ans.

## 🎮 Concept

Le joueur interagit avec des personnages IA dont la personnalité est construite à partir d'un système RAG (Retrieval-Augmented Generation). Chaque document du RAG représente un souvenir du personnage, structuré en trois actes avec des métadonnées riches.

### Fonctionnalités principales

- **Système RAG avancé** : Génération automatique de souvenirs structurés
- **IA conversationnelle** : Dialogues naturels avec GPT-4 et function calling
- **Progression par niveaux** : Déblocage via phrases-clés émotionnelles
- **Système d'intimité** : Développement de relations avec les personnages
- **Interface immersive** : UI moderne avec animations et design émotionnel

## 🛠 Stack Technique

### Frontend Mobile
- **React Native** avec Expo
- **NativeWind** (Tailwind CSS pour React Native)
- **React Navigation** pour la navigation
- **TypeScript** pour la sécurité des types

### Backend IA
- **Node.js** avec Express
- **OpenAI GPT-4** avec function calling
- **LangChain** pour l'orchestration RAG
- **Pinecone** pour le vector store
- **text-embedding-3-large** pour les embeddings

### Base de données
- **PostgreSQL** via Supabase
- Stockage des souvenirs, métadonnées et progression

## 📁 Structure du Projet

```
obiki-mobile-game/
├── src/                    # Application React Native
│   ├── screens/           # Écrans principaux
│   ├── types/             # Types TypeScript
│   └── services/          # Services API
├── backend/               # Backend Node.js
│   ├── src/
│   │   ├── services/      # Services IA et RAG
│   │   ├── routes/        # Routes API
│   │   └── data/          # Données d'exemple
│   └── package.json
├── App.tsx               # Point d'entrée principal
└── README.md
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+
- npm ou yarn
- Expo CLI
- Comptes : OpenAI, Pinecone, Supabase

### Configuration Backend

1. **Installer les dépendances**
```bash
cd backend
npm install
```

2. **Configuration des variables d'environnement**
```bash
cp .env.example .env
# Remplir avec vos clés API
```

3. **Démarrer le serveur**
```bash
npm run dev
```

### Configuration Mobile

1. **Installer les dépendances**
```bash
npm install
```

2. **Démarrer l'application**
```bash
npx expo start
```

## 🎯 Personnage Principal : Léa

### Personnalité
- **Traits** : Créative, introspective, empathique, perfectionniste, rêveuse
- **Style de parole** : Poétique et nuancé
- **Vulnérabilités** : Abandon, critique artistique, solitude urbaine
- **Environnement** : Appartement parisien artistique

### Souvenirs Disponibles (Niveau 1)
1. **Le jardin secret de grand-mère** (Enfance, intensité 8/10)
2. **La révélation artistique** (Jeune adulte, intensité 9/10)
3. **Premier chagrin d'amour** (Verrouillé)

## 🔓 Système de Progression

### Niveau 1 : L'Appartement Parisien
- **Phrase-clé** : "Les souvenirs sont les seules choses qui nous appartiennent vraiment"
- **Intimité requise** : 3/10
- **Souvenirs requis** : Jardin de grand-mère + Révélation artistique

### Mécaniques de Jeu
- **Intimité** : Augmente via conversations profondes et souvenirs partagés
- **Déblocage** : Combinaison phrase-clé + niveau d'intimité
- **Souvenirs** : Accessibilité basée sur la confiance développée

## 📱 Écrans Principaux

1. **HomeScreen** : Écran d'accueil avec ambiance cinématique
2. **GameScreen** : Interface de conversation avec barre d'intimité
3. **MemoryScreen** : Exploration des souvenirs avec détails émotionnels

## 🤖 API Endpoints

### Conversation
- `POST /api/conversation/start` - Démarrer une conversation
- `POST /api/conversation/message` - Envoyer un message
- `POST /api/conversation/check-key-phrase` - Vérifier phrase-clé

### Souvenirs
- `POST /api/memory/generate` - Générer un nouveau souvenir
- `GET /api/memory/example` - Récupérer l'exemple structuré
- `POST /api/memory/search` - Rechercher dans les souvenirs

### Personnages
- `GET /api/character/lea` - Récupérer Léa
- `POST /api/character/generate` - Générer une personnalité

## 🎨 Design et UX

### Palette de Couleurs
- **Primaire** : Bleus profonds (#1a1a2e, #16213e)
- **Accents** : Rose (#e91e63), Or (#ffd700), Violet (#9c27b0)
- **Interface** : Dégradés sombres avec touches lumineuses

### Typographie
- **Game** : Orbitron (titres, UI)
- **Story** : Crimson Text (dialogues, contenus narratifs)

## 🔮 Fonctionnalités Futures

- Nouveaux personnages et environnements
- Système de sauvegarde cloud
- Achievements et collectibles
- Mode multijoueur asymétrique
- Intégration réalité augmentée

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

---

**Obiki** - Où les souvenirs prennent vie 💫
# obiki
# obiki
