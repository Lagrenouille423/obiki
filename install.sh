#!/bin/bash

echo "🚀 Installation d'Obiki - Jeu Mobile Narratif Interactif"
echo "========================================================="

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé"
    echo "📥 Installation de Node.js via Homebrew..."
    
    # Vérifier si Homebrew est installé
    if ! command -v brew &> /dev/null; then
        echo "📥 Installation de Homebrew..."
        /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    fi
    
    # Installer Node.js
    brew install node
else
    echo "✅ Node.js est déjà installé ($(node --version))"
fi

# Installer les dépendances du frontend
echo "📦 Installation des dépendances frontend..."
npm install

# Installer les dépendances du backend
echo "📦 Installation des dépendances backend..."
cd backend
npm install
cd ..

# Installer Expo CLI globalement
echo "📱 Installation d'Expo CLI..."
npm install -g @expo/cli

echo ""
echo "✅ Installation terminée !"
echo ""
echo "🔧 Prochaines étapes :"
echo "1. Configurez vos clés API dans backend/.env"
echo "2. Lancez le backend : cd backend && npm run dev"
echo "3. Lancez l'app mobile : npx expo start"
echo ""
echo "📖 Consultez setup-instructions.md pour configurer les clés API"
