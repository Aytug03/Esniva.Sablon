FROM node:24-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm test && npm prune --omit=dev
FROM node:24-bookworm-slim
WORKDIR /app
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/renderer ./renderer
COPY package.json serve.mjs ./
ENV CONTAINER=1 PORT=4393
USER node
EXPOSE 4393
HEALTHCHECK CMD node -e "fetch('http://127.0.0.1:4393/health').then(r=>process.exit(r.ok?0:1))"
CMD ["node","serve.mjs"]
