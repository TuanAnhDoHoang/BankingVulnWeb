# Backend image for TypeScript Express server
FROM node:20-alpine AS builder
WORKDIR /app

# Install dependencies first for better caching
COPY package.json package-lock.json* ./
RUN npm install

COPY . .
RUN npm run build

# Production runtime image
FROM node:20-alpine AS runner
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --production

COPY --from=builder /app/dist ./dist
RUN mkdir -p ./uploads

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "dist/server.js"]
