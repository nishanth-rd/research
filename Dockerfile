FROM alpine:3.21 AS builder
ARG MDBOOK_VERSION=0.5.4
RUN apk add --no-cache curl tar \
 && curl -sSL "https://github.com/rust-lang/mdBook/releases/download/v${MDBOOK_VERSION}/mdbook-v${MDBOOK_VERSION}-x86_64-unknown-linux-musl.tar.gz" \
    | tar -xz -C /usr/local/bin
WORKDIR /app
COPY book.toml ./
COPY src ./src
RUN mdbook build -d /app/book

FROM nginx:alpine
COPY --from=builder /app/book /usr/share/nginx/html/research
RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  location = / { return 302 /research/; }\n  location /research/ { try_files $uri $uri/ $uri.html /research/404.html; }\n}\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
