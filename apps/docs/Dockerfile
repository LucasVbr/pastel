# Built from the repository root: the docs need the packages.
#   docker build -f apps/docs/Dockerfile .

FROM node:24-alpine AS build
WORKDIR /app
COPY . .
RUN npm ci && npm run build && npm run build-site -w @lucasvbr/pastel-docs

# Served under /pastel/ (https://projects.lucasvbr.dev/pastel/).
FROM nginx:1-alpine AS production
COPY apps/docs/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/apps/docs/build/redirects.conf /etc/nginx/pastel-redirects.conf
COPY --from=build /app/apps/docs/dist /usr/share/nginx/html/pastel
EXPOSE 80
