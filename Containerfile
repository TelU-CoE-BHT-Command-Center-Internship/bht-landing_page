# syntax=docker/dockerfile:1
# The public landing page as a standalone Next.js server. It never calls the BHT-Nexus server.

FROM docker.io/library/node:24.18.0-slim AS scaffold
WORKDIR /app
COPY package.json package-lock.json .npmrc ./

FROM scaffold AS deps
RUN npm ci

FROM scaffold AS builder
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM gcr.io/distroless/nodejs24-debian12:nonroot AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3002
ENV HOSTNAME=0.0.0.0

COPY --from=builder --chown=nonroot:nonroot /app/.next/standalone ./
COPY --from=builder --chown=nonroot:nonroot /app/.next/static ./.next/static
COPY --from=builder --chown=nonroot:nonroot /app/public ./public

USER nonroot

EXPOSE 3002

CMD ["server.js"]
