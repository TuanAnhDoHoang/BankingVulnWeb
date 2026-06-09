# Frontend build stage
FROM node:20-alpine AS builder
WORKDIR /app

ARG VITE_SERVER_HOST=http://localhost
ARG VITE_SERVER_PORT=3000
ENV VITE_SERVER_HOST=${VITE_SERVER_HOST}
ENV VITE_SERVER_PORT=${VITE_SERVER_PORT}

COPY package.json package-lock.json* ./
RUN npm install

COPY . .
RUN npm run build

# Nginx runtime stage for static files
FROM nginx:stable-alpine AS runtime
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
