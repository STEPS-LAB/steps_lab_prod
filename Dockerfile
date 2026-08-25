# Host-agnostic production image. No platform SDKs, no build-time network calls
# beyond `npm ci`, no privileged runtime.
#
#   docker build -t steps-lab .
#   docker run -p 3000:3000 -e NEXT_PUBLIC_SITE_URL=https://example.com steps-lab

# ---------------------------------------------------------------- dependencies
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
# `--omit=dev` would drop sharp, which is only needed by the asset scripts —
# the generated assets are committed, so the runtime image does not need them.
RUN npm ci --omit=dev --ignore-scripts

# --------------------------------------------------------------------- builder
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --ignore-scripts
COPY . .

# `standalone` emits a self-contained server bundle in .next/standalone.
ENV NEXT_OUTPUT=standalone
ENV NEXT_TELEMETRY_DISABLED=1

# Baked into the client bundle, so it must be present at build time. Override
# with --build-arg SITE_URL=https://your-domain.
ARG SITE_URL=http://localhost:3000
ENV NEXT_PUBLIC_SITE_URL=$SITE_URL

RUN npm run build

# ---------------------------------------------------------------------- runner
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=4s --start-period=10s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/uk').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "server.js"]
