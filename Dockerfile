FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY src ./src
RUN npm run docs:build

FROM nginx:alpine
COPY --from=builder /app/src/.vitepress/dist /usr/share/nginx/html/research
RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  location = / { return 302 /research/; }\n  location /research/ { try_files $uri $uri/ $uri.html /research/404.html; }\n}\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
