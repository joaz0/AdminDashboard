# --- ESTÁGIO 1: O Construtor (Node.js) ---
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Compila para produção (Otimizado)
RUN npm run build -- --configuration production

# --- ESTÁGIO 2: O Servidor (Nginx) ---
FROM nginx:alpine

# Limpa a pasta padrão do Nginx
RUN rm -rf /usr/share/nginx/html/*

# COPIA os arquivos gerados no estágio anterior.
# Em Angular 17/18, o caminho geralmente inclui /browser no final
COPY --from=build /app/dist/admin-dashboard/browser /usr/share/nginx/html

# Copie sua configuração personalizada do Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]