# 🐳 CloudCentinel Landing Page - Deployment con Docker

Guía completa para desplegar la landing page de CloudCentinel usando Docker en Contabo VPS con Dokploy.

---

## 📋 Tabla de Contenidos

- [Requisitos](#requisitos)
- [Arquitectura](#arquitectura)
- [Deployment Local](#deployment-local)
- [Deployment con Dokploy](#deployment-con-dokploy)
- [Configuración DNS](#configuración-dns)
- [Verificación](#verificación)
- [Troubleshooting](#troubleshooting)

---

## 🔧 Requisitos

### En tu máquina local (para testing)
- Docker 20.10+ y Docker Compose 2.0+
- Git

### En tu VPS Contabo
- Dokploy instalado y configurado
- Acceso SSH al VPS
- Dominio `cloudcentinel.com` apuntando al VPS

---

## 🏗️ Arquitectura

```
Internet
   │
   ↓
Nginx (Puerto 80)
   │
   ├─→ Archivos estáticos (/public)
   ├─→ Next.js assets (/_next/static) [cache 1 año]
   └─→ Next.js Server (Puerto 3000)
        │
        ├─→ / (Home)
        ├─→ /privacidad (Política de Privacidad)
        ├─→ /terminos (Términos de Servicio)
        ├─→ /contacto (Contacto)
        ├─→ /robots.txt
        └─→ /sitemap.xml
```

**Componentes**:
- **Nginx**: Reverse proxy, cache de archivos estáticos, headers de seguridad
- **Next.js Standalone**: Servidor de aplicación optimizado
- **Supervisor**: Gestiona nginx + Next.js en un solo contenedor

---

## 🚀 Deployment Local (Testing)

### 1. Clonar o posicionarse en el proyecto

```bash
cd /path/to/landing-page-content
```

### 2. Build de la imagen Docker

```bash
docker build -t cloudcentinel-landing:latest .
```

**Tiempo estimado**: 3-5 minutos (primera vez)

### 3. Ejecutar con Docker Compose

```bash
docker-compose up -d
```

### 4. Verificar

```bash
# Ver logs
docker-compose logs -f

# Verificar que el contenedor está corriendo
docker ps

# Probar el sitio
curl http://localhost
```

Abrir en navegador: **http://localhost**

### 5. Detener

```bash
docker-compose down
```

---

## 📦 Deployment con Dokploy

### Método 1: Deploy desde Git Repository (Recomendado)

#### Paso 1: Subir código a Git

```bash
# Inicializar repositorio si no existe
git init

# Añadir archivos
git add .
git commit -m "Add Docker configuration for Dokploy deployment"

# Subir a GitHub/GitLab/Bitbucket
git remote add origin https://github.com/tu-usuario/cloudcentinel-landing.git
git push -u origin main
```

#### Paso 2: Configurar en Dokploy

1. **Login a Dokploy**: Accede a tu panel de Dokploy (ej: `https://dokploy.tu-vps.com`)

2. **Crear Nuevo Proyecto**:
   - Click en "New Project"
   - Nombre: `cloudcentinel-landing`
   - Descripción: "CloudCentinel Landing Page"

3. **Añadir Aplicación**:
   - Tipo: **Docker Compose** o **Dockerfile**
   - Git Repository: `https://github.com/tu-usuario/cloudcentinel-landing.git`
   - Branch: `main`
   - Build Path: `/` (raíz del proyecto)

4. **Configurar Build**:
   - Dockerfile Path: `./Dockerfile`
   - Context: `.`
   - Build Args: (ninguno necesario)

5. **Configurar Environment Variables**:
   ```
   NODE_ENV=production
   NEXT_TELEMETRY_DISABLED=1
   ```

6. **Configurar Dominio**:
   - Domain: `cloudcentinel.com`
   - SSL: ✅ Activar (Let's Encrypt automático)

7. **Configurar Puertos**:
   - Container Port: `80`
   - Host Port: `80` (o el que Dokploy asigne)

8. **Deploy**:
   - Click en "Deploy"
   - Esperar 5-10 minutos (primera vez)

---

### Método 2: Deploy Manual (Dockerfile Upload)

Si prefieres no usar Git:

1. **Comprimir el proyecto**:
   ```bash
   tar -czf cloudcentinel-landing.tar.gz \
     Dockerfile \
     nginx.conf \
     supervisord.conf \
     docker-compose.yml \
     .dockerignore \
     next.config.mjs \
     package.json \
     package-lock.json \
     pnpm-lock.yaml \
     tsconfig.json \
     postcss.config.mjs \
     components.json \
     app/ \
     components/ \
     hooks/ \
     lib/ \
     public/ \
     styles/
   ```

2. **Subir a tu VPS**:
   ```bash
   scp cloudcentinel-landing.tar.gz user@your-vps-ip:/home/user/
   ```

3. **En el VPS**:
   ```bash
   ssh user@your-vps-ip
   mkdir -p ~/cloudcentinel-landing
   cd ~/cloudcentinel-landing
   tar -xzf ../cloudcentinel-landing.tar.gz
   ```

4. **Build y Run con Docker**:
   ```bash
   docker build -t cloudcentinel-landing:latest .
   docker run -d \
     --name cloudcentinel-landing \
     --restart unless-stopped \
     -p 80:80 \
     -e NODE_ENV=production \
     -e NEXT_TELEMETRY_DISABLED=1 \
     cloudcentinel-landing:latest
   ```

5. **Configurar con Dokploy**:
   - Importa el contenedor existente en Dokploy
   - O usa Dokploy CLI para registrarlo

---

## 🌐 Configuración DNS en Cloudflare

### Opción A: Cloudflare Proxy (Recomendado)

```
Tipo    Nombre    Contenido                      Proxy   TTL
----    ------    ---------                      -----   ---
A       @         [IP de tu VPS Contabo]         ✅ ON   Auto
A       www       [IP de tu VPS Contabo]         ✅ ON   Auto
```

**Ventajas**:
- SSL automático
- DDoS protection
- Cache global
- Analytics

### Opción B: DNS Only

```
Tipo    Nombre    Contenido                      Proxy   TTL
----    ------    ---------                      -----   ---
A       @         [IP de tu VPS Contabo]         ⬜ OFF  1 hora
A       www       [IP de tu VPS Contabo]         ⬜ OFF  1 hora
```

**Nota**: Si usas DNS Only, configura SSL en tu VPS con Certbot:

```bash
# En tu VPS
sudo apt install certbot
sudo certbot certonly --standalone -d cloudcentinel.com -d www.cloudcentinel.com
```

Luego actualiza nginx.conf para usar los certificados.

---

## ✅ Verificación Post-Deployment

### 1. Verificar el sitio está online

```bash
# Desde cualquier máquina
curl -I https://cloudcentinel.com

# Debe retornar: HTTP/2 200
```

### 2. Verificar todas las páginas

```bash
# Home
curl -I https://cloudcentinel.com/

# Política de Privacidad
curl -I https://cloudcentinel.com/privacidad

# Términos de Servicio
curl -I https://cloudcentinel.com/terminos

# Contacto
curl -I https://cloudcentinel.com/contacto

# Robots.txt
curl https://cloudcentinel.com/robots.txt

# Sitemap
curl https://cloudcentinel.com/sitemap.xml
```

### 3. Verificar HTTPS

```bash
# SSL Labs Test
# Abrir en navegador:
https://www.ssllabs.com/ssltest/analyze.html?d=cloudcentinel.com
```

Objetivo: **Grado A** o **A+**

### 4. Verificar Headers de Seguridad

```bash
curl -I https://cloudcentinel.com | grep -E "(X-Frame|X-Content|X-XSS|Content-Security)"
```

Debe mostrar:
```
X-Frame-Options: SAMEORIGIN
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Content-Security-Policy: ...
```

### 5. Verificar Performance

**Lighthouse Test**:
1. Abrir Chrome DevTools (F12)
2. Tab "Lighthouse"
3. Generar reporte
4. **Objetivo**: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 100

**PageSpeed Insights**:
```
https://pagespeed.web.dev/analysis?url=https://cloudcentinel.com
```

### 6. Verificar Responsive

Probar en:
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

### 7. Verificar Logs

```bash
# Si usas Docker Compose
docker-compose logs -f

# Si usas Docker directo
docker logs -f cloudcentinel-landing

# Ver logs de nginx específicamente
docker exec cloudcentinel-landing tail -f /var/log/nginx/access.log
docker exec cloudcentinel-landing tail -f /var/log/nginx/error.log
```

---

## 🔍 Troubleshooting

### Problema: El contenedor no inicia

```bash
# Ver logs detallados
docker logs cloudcentinel-landing

# Entrar al contenedor para debug
docker exec -it cloudcentinel-landing sh

# Verificar supervisor
docker exec cloudcentinel-landing supervisorctl status
```

**Solución común**:
- Verificar que no hay otro servicio en puerto 80
- Revisar logs de Next.js: `/var/log/supervisor/nextjs-*.log`

---

### Problema: 502 Bad Gateway

**Causa**: Nginx no puede conectar con Next.js en puerto 3000

**Debug**:
```bash
# Verificar que Next.js está corriendo
docker exec cloudcentinel-landing supervisorctl status nextjs

# Ver logs de Next.js
docker exec cloudcentinel-landing tail -f /var/log/supervisor/nextjs-stdout*

# Verificar puerto 3000
docker exec cloudcentinel-landing netstat -tlnp | grep 3000
```

**Solución**:
```bash
# Reiniciar Next.js
docker exec cloudcentinel-landing supervisorctl restart nextjs
```

---

### Problema: Páginas no cargan (404)

**Causa**: Build de Next.js falló o archivos no se copiaron correctamente

**Debug**:
```bash
# Verificar estructura de archivos
docker exec cloudcentinel-landing ls -la /app/
docker exec cloudcentinel-landing ls -la /app/.next/

# Rebuild forzado
docker-compose build --no-cache
docker-compose up -d
```

---

### Problema: CSS no carga / estilos rotos

**Causa**: Problema con archivos estáticos o CSP

**Debug**:
```bash
# Verificar _next/static
docker exec cloudcentinel-landing ls -la /app/.next/static/

# Ver errores de nginx
docker exec cloudcentinel-landing tail -f /var/log/nginx/error.log
```

**Solución**:
- Verificar que `next.config.mjs` tiene `output: 'standalone'`
- Verificar CSP en nginx.conf no bloquea assets

---

### Problema: Build muy lento

**Optimizaciones**:

1. **Usar BuildKit**:
   ```bash
   DOCKER_BUILDKIT=1 docker build -t cloudcentinel-landing:latest .
   ```

2. **Limpiar cache de Docker**:
   ```bash
   docker builder prune -a
   ```

3. **Aumentar memoria de Docker**:
   - Docker Desktop → Settings → Resources → Memory: 4GB+

---

### Problema: Imagen muy grande

**Verificar tamaño**:
```bash
docker images cloudcentinel-landing:latest
```

**Tamaño esperado**: ~200-400 MB

**Si es mayor**:
- Verificar que `.dockerignore` está funcionando
- Asegurar multi-stage build
- Limpiar node_modules innecesarios

---

## 📊 Monitoreo

### Health Check

El contenedor incluye un health check automático:

```bash
# Verificar health status
docker ps --format "table {{.Names}}\t{{.Status}}"
```

Debe mostrar: `healthy`

### Endpoint de Health

```bash
curl http://localhost/health
# Debe retornar: healthy
```

### Logs en tiempo real

```bash
# Todos los logs
docker-compose logs -f

# Solo nginx
docker exec cloudcentinel-landing tail -f /var/log/nginx/access.log

# Solo Next.js
docker exec cloudcentinel-landing tail -f /var/log/supervisor/nextjs-stdout*
```

---

## 🔄 Actualización de la Aplicación

### Con Git (Dokploy automático)

```bash
# Hacer cambios en tu código
git add .
git commit -m "Update landing page content"
git push origin main

# Dokploy detectará el push y desplegará automáticamente
```

### Manual

```bash
# Pull nuevo código
git pull origin main

# Rebuild
docker-compose build --no-cache

# Restart
docker-compose up -d

# Verificar
docker-compose logs -f
```

---

## 🗑️ Limpieza

### Detener y eliminar contenedor

```bash
docker-compose down
```

### Eliminar imagen

```bash
docker rmi cloudcentinel-landing:latest
```

### Limpiar todo Docker

```bash
# ⚠️ CUIDADO: Esto elimina TODO
docker system prune -a --volumes
```

---

## 📞 Soporte

Si tienes problemas con el deployment:

1. **Revisar logs**: `docker-compose logs -f`
2. **Verificar health**: `docker ps`
3. **Testear local**: `docker-compose up` (sin -d)
4. **Revisar configuración DNS**: `dig cloudcentinel.com`

Para problemas específicos de Dokploy, consulta:
- Documentación oficial: https://docs.dokploy.com
- Discord: https://discord.gg/dokploy

---

## 🎉 ¡Listo!

Tu landing page debería estar corriendo en:

**Producción**: https://cloudcentinel.com

**Páginas**:
- https://cloudcentinel.com/ (Home)
- https://cloudcentinel.com/privacidad (Política de Privacidad)
- https://cloudcentinel.com/terminos (Términos de Servicio)
- https://cloudcentinel.com/contacto (Contacto)

**SEO**:
- https://cloudcentinel.com/robots.txt
- https://cloudcentinel.com/sitemap.xml

---

**Siguiente paso**: Enviar solicitud a AWS SES para aprobación de producción 🚀
