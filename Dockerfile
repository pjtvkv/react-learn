# Base image provides Node.js runtime for Vite + React dev server
FROM node:20-alpine

WORKDIR /app

# Only copy package manifests at first so Docker can cache dependency install
COPY package*.json ./

# Install dependencies (will run again in container when volume mounted)
RUN npm install --no-audit --no-fund

# Copy the rest of the project files (kept for completeness; overridden by bind mount in dev)
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev"]
