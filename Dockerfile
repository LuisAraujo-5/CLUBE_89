# Imagem única de produção: o back_end serve a API em /api e o site (front_end) no mesmo domínio.

# 1) Build do site
FROM node:22-alpine AS front
WORKDIR /front
COPY front_end/package*.json ./
RUN npm ci
COPY front_end/ ./
# Mesmo domínio da API, então o caminho relativo basta
ENV VITE_API_URL=/api
RUN npm run build

# 2) Build da API
FROM node:22-alpine AS back
WORKDIR /back
COPY back_end/package*.json ./
COPY back_end/prisma ./prisma/
RUN npm ci
COPY back_end/ ./
RUN npm run build

# 3) Imagem final
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3333
# O banco fica no volume persistente montado em /data
ENV DATABASE_URL=file:/data/clube89.db
COPY back_end/package*.json ./
COPY back_end/prisma ./prisma/
RUN npm ci --omit=dev && npx prisma generate && npm cache clean --force
COPY --from=back /back/dist ./dist
COPY --from=front /front/dist ./public
RUN mkdir -p /data
EXPOSE 3333
CMD ["npm", "run", "start:prod"]
