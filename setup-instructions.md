# Configuration des Clés API pour Obiki

## 🔑 Clés API Requises

### 1. OpenAI API Key
1. Allez sur https://platform.openai.com/api-keys
2. Créez une nouvelle clé API
3. Copiez la clé et remplacez `your_openai_api_key_here` dans `/backend/.env`

### 2. Pinecone API Key
1. Créez un compte sur https://www.pinecone.io/
2. Créez un nouvel index nommé `obiki-memories`
3. Dimension: 3072 (pour text-embedding-3-large)
4. Metric: cosine
5. Copiez votre API key et environment dans `/backend/.env`

### 3. Supabase (Optionnel pour la démo)
1. Créez un projet sur https://supabase.com/
2. Récupérez l'URL et les clés dans Settings > API
3. Remplacez les valeurs dans `/backend/.env`

## ⚠️ Important
- Gardez vos clés API secrètes
- Ne les commitez jamais dans Git
- Le fichier `.env` est déjà dans `.gitignore`
