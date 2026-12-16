FROM node:24-alpine AS builder
WORKDIR /site
COPY package.json ./
COPY scripts scripts
COPY src src
COPY public public
ARG MODE=PRE_LAUNCH
ENV STAGE=production MODE=$MODE
RUN node scripts/build.ts
FROM node:24-alpine
WORKDIR /site
ENV STAGE=production HOST=0.0.0.0 PORT=4390
COPY --from=builder /site/dist dist
COPY --from=builder /site/src/config.ts /site/src/forms.ts ./src/
COPY --from=builder /site/scripts/server.ts ./scripts/
COPY package.json ./
USER node
EXPOSE 4390
CMD ["node","scripts/server.ts"]
