# ================================
# Stage 1: Dependencies
# ================================
FROM node:20-alpine AS deps

# Instalar dependencias del sistema necesarias
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copiar archivos de dependencias
COPY package.json package-lock.json* pnpm-lock.yaml* ./

# Instalar dependencias basado en el lock file disponible
RUN \
  if [ -f package-lock.json ]; then \
    npm ci; \
  elif [ -f pnpm-lock.yaml ]; then \
    corepack enable pnpm && pnpm install --no-frozen-lockfile; \
  else \
    npm install; \
  fi

# ================================
# Stage 2: Builder
# ================================
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar dependencias desde stage anterior
COPY --from=deps /app/node_modules ./node_modules

# Copiar código fuente
COPY . .

# Variables de entorno para el build
ENV NEXT_TELEMETRY_DISABLED=1
ENV NODE_ENV=production

# Build de Next.js (genera carpeta .next/standalone)
RUN \
  if [ -f package-lock.json ]; then \
    npm run build; \
  elif [ -f pnpm-lock.yaml ]; then \
    corepack enable pnpm && pnpm run build; \
  else \
    npm run build; \
  fi

# ================================
# Stage 3: Runner con Nginx
# ================================
FROM node:20-alpine AS runner

# Instalar nginx y supervisor para manejar múltiples procesos
RUN apk add --no-cache nginx supervisor

WORKDIR /app

# Configurar usuario no-root para seguridad
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Variables de entorno
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Copiar archivos necesarios desde builder
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Crear directorio para logs de nginx
RUN mkdir -p /var/log/nginx /var/lib/nginx/tmp /run/nginx
RUN chown -R nginx:nginx /var/log/nginx /var/lib/nginx /run/nginx

# Copiar configuración de nginx
COPY nginx.conf /etc/nginx/nginx.conf

# Copiar configuración de supervisor
COPY supervisord.conf /etc/supervisord.conf

# Cambiar a usuario no-root
USER nextjs

# Exponer puerto 80 (nginx)
EXPOSE 80

# Volver a root para iniciar supervisor
USER root

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost/ || exit 1

# Iniciar supervisor (maneja nginx + next.js)
CMD ["/usr/bin/supervisord", "-c", "/etc/supervisord.conf"]
