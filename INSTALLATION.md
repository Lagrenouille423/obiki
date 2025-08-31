# 🚀 Installation Manuelle d'Obiki

## Étape 1 : Installer Node.js

### Option A : Via le site officiel (Recommandé)
1. Allez sur https://nodejs.org/
2. Téléchargez la version LTS (Long Term Support)
3. Installez le fichier .pkg téléchargé
4. Vérifiez l'installation : `node --version`

### Option B : Via Homebrew
```bash
# Installer Homebrew si pas déjà fait
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Installer Node.js
brew install node
```

## Étape 2 : Installer les dépendances

### Frontend (React Native)
```bash
cd /Users/valentinescolaro/CascadeProjects/obiki-mobile-game
npm install
```

### Backend (Node.js)
```bash
cd backend
npm install
cd ..
```

### Expo CLI (pour React Native)
```bash
npm install -g @expo/cli
```

## Étape 3 : Configuration des clés API

Éditez le fichier `backend/.env` et remplacez :
- `your_openai_api_key_here` par votre clé OpenAI
- `your_pinecone_api_key_here` par votre clé Pinecone
- Les autres clés selon vos besoins

## Étape 4 : Lancer l'application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

### Terminal 2 - Frontend Mobile
```bash
npx expo start
```

## 🔧 Dépannage

### Si npm n'est pas trouvé
- Redémarrez votre terminal après l'installation de Node.js
- Vérifiez que Node.js est dans votre PATH

### Si Expo ne démarre pas
```bash
npm install -g @expo/cli --force
```

### Si les dépendances échouent
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```
