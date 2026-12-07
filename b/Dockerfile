FROM node:26-alpine3.23 AS builder

RUN npm install -g pnpm@10.17.1

WORKDIR /app

COPY package.json pnpm-lock.yaml ./

RUN pnpm install --frozen-lockfile

COPY . .

RUN pnpm build 

FROM node:26-alpine3.23 AS prod

RUN npm install -g pnpm@10.17.1

WORKDIR /app


COPY package.json pnpm-lock.yaml ./

RUN pnpm install --prod --frozen-lockfile

FROM gcr.io/distroless/nodejs22-debian12:nonroot

WORKDIR /app

COPY --from=prod --chown=nonroot:nonroot  /app/node_modules ./node_modules

COPY --from=builder --chown=nonroot:nonroot  /app/package.json  ./package.json

COPY --from=builder --chown=nonroot:nonroot  /app/dist ./dist


EXPOSE 3000

CMD [ "dist/index.js" ]