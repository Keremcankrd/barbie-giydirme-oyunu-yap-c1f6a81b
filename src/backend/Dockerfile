# Multi-stage build ve Non-root user prensipleri ile güvenli backend image
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
# GÜVENLİK: node kullanıcısı root değildir.
USER node
COPY --from=builder --chown=node:node /app/package*.json ./
RUN npm ci --only=production
COPY --from=builder --chown=node:node /app/dist ./dist

EXPOSE 3000
CMD ["node", "dist/server.js"]
