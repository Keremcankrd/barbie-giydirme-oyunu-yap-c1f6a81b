# Mobil uygulama build ve CI ortamı için (React Native / Expo)
FROM node:20-alpine
WORKDIR /app
RUN apk add --no-cache bash git
COPY package*.json ./
RUN npm ci
COPY . .
# Mobile "build" işlemi genelde CI araçlarında artifact (APK/AAB) üretmek içindir.
# Production ortamında çalıştırılmaz, build edilir.
CMD ["npm", "run", "build:mobile"]
