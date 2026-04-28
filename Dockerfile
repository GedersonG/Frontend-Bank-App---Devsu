FROM node:22-alpine AS builder

WORKDIR /app

COPY . .

RUN npm ci

RUN npx ng build --configuration=production

FROM nginx:alpine

COPY --from=builder /app/dist/frontend-app/browser /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
