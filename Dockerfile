FROM node:20-slim

WORKDIR /usr/src/app

# Copiamos primero los manifiestos para aprovechar la cache de capas de Docker:
# si package*.json no cambia, no se vuelve a correr npm install.
COPY package*.json ./

RUN npm install --omit=dev

# Resto del código fuente del proyecto
COPY . .

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE 3000

CMD ["node", "src/app.js"]
