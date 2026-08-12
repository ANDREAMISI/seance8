# Étape 1 : Build (développement)
FROM node:18-alpine AS builder

WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances (uniquement production)
RUN npm install --omit=dev

# Copier le code source
COPY . .

# Étape 2 : Image finale (production)
FROM node:18-alpine

WORKDIR /app

# Copier les dépendances depuis l'étape builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/server.js ./server.js
COPY --from=builder /app/package.json ./package.json

# Port exposé
EXPOSE 3000

# Démarrer l'application
CMD ["node", "server.js"]
