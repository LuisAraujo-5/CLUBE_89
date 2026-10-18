# Stage 1: Build the React application with Vite
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Endereço público da API, embutido no build (ex.: --build-arg VITE_API_URL=https://api.seudominio.com.br/api)
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Copy full source code and build
COPY . .
RUN npm run build

# Stage 2: Serve the application using Nginx
FROM nginx:alpine

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build artifacts from stage 1
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
