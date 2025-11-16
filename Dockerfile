FROM oven/bun:1

WORKDIR /app

COPY ./bun.lock ./bun.lock

COPY ./package.json ./package.json

RUN bun install

COPY . .

EXPOSE 8002

CMD ["bun","index.ts"]