/**
 * Frontend Dockerfile
 * frontend/Dockerfile
 */

FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY src ./src
COPY public ./public
COPY vite.config.ts tsconfig.json tailwind.config.js postcss.config.js ./

RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
