# 1. Usamos Node 20 (LTS Atual) numa versão leve (Alpine)
FROM node:20-alpine

# 2. Definimos a pasta de trabalho interna
WORKDIR /app

# 3. Copiamos APENAS os arquivos de dependência (Cache Layer)
COPY package*.json ./

# 4. Instalamos as dependências
RUN npm install

# 5. CRUCIAL: Copiamos a pasta do Prisma ANTES de gerar o cliente
COPY prisma ./prisma/

# 6. Geramos o Prisma Client (Isso cria os arquivos JS para acessar o banco)
RUN npx prisma generate

# 7. Agora sim, copiamos todo o resto do código
COPY . .

# 8. Compilamos o TypeScript (assumindo que você tenha o script "build" no package.json)
RUN npm run build

# 9. Expomos a porta da API
EXPOSE 3000

# 10. Comando para iniciar
CMD ["npm", "start"]