
# Stage 1: Install dependencies
FROM node:22-bookworm-slim AS deps

WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl \
    && rm -rf /var/lib/apt/lists/*

COPY package*.json ./

RUN npm ci


# Stage 2: Build Next.js application
FROM node:22-bookworm-slim AS builder

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build-time placeholders. No real database connection is made here.
ENV DATABASE_URL="mysql://build:build@127.0.0.1:3306/hdm"
ENV DATABASE_HOST="127.0.0.1"
ENV DATABASE_USER="build"
ENV DATABASE_PASSWORD="build"
ENV DATABASE_NAME="hdm"
ENV JWT_SECRET="build-only-placeholder"

RUN npx prisma generate --config prisma7.config.ts

RUN npm run build


# Stage 3: Run database migrations
FROM deps AS migrator

WORKDIR /app

COPY prisma ./prisma
COPY prisma7.config.ts ./

CMD ["npx", "prisma", "migrate", "deploy", "--config", "prisma7.config.ts"]


# Stage 4: Production application
FROM node:22-bookworm-slim AS runner

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public

USER node

EXPOSE 3000

CMD ["node", "server.js"]
