# Build stage — compiles the static site into dist/
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# Serve stage — nginx serves dist/ with the same security headers and
# SPA fallback as public/_headers (see nginx.conf). The previous image
# served via `vite preview` (a dev server) with no security headers.
FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
