# Guía de Despliegue - GasCompare Landing Page

## Opciones de Hosting Recomendadas

### 1. **Vercel** (Recomendado)

**Ventajas:**
- Deploy automático desde GitHub
- SSL gratuito
- CDN global
- Preview deployments para cada PR
- Gratis para proyectos personales

**Pasos:**
1. Visita [vercel.com](https://vercel.com)
2. Conecta tu cuenta de GitHub
3. Importa el repositorio `HispalTechSL/GasCompareWeb`
4. Vercel detectará automáticamente Vite
5. Click en "Deploy"
6. Tu sitio estará en `https://gascompare-web.vercel.app` (puedes configurar dominio custom)

**Configuración automática:**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

---

### 2. **Netlify**

**Pasos:**
1. Visita [netlify.com](https://netlify.com)
2. Click en "New site from Git"
3. Conecta GitHub y selecciona el repositorio
4. Configuración:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click en "Deploy site"

**Archivo de configuración** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### 3. **GitHub Pages**

**Pasos:**
1. Instala `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Añade scripts en `package.json`:
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Actualiza `vite.config.ts`:
   ```typescript
   export default defineConfig({
     base: '/GasCompareWeb/',
     // ... resto de config
   })
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

5. Habilita GitHub Pages en Settings → Pages → Source: gh-pages branch

---

### 4. **Cloudflare Pages**

**Pasos:**
1. Visita [pages.cloudflare.com](https://pages.cloudflare.com)
2. Conecta tu repositorio GitHub
3. Configuración:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Click en "Save and Deploy"

---

## Dominio Personalizado

### Configurar dominio en Vercel:
1. Ve a tu proyecto → Settings → Domains
2. Añade tu dominio (ej: `www.gascompare.es`)
3. Configura los DNS records que te indique Vercel

### DNS Records típicos:
```
Type  Name   Value
A     @      76.76.21.21
CNAME www    cname.vercel-dns.com
```

---

## Variables de Entorno

Si en el futuro necesitas variables de entorno:

**Archivo `.env`:**
```env
VITE_API_URL=https://api.example.com
VITE_ANALYTICS_ID=GA-XXXXXXXXX
```

**Uso en código:**
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

---

## Optimizaciones Pre-Deploy

### 1. Build de producción local
```bash
npm run build
npm run preview  # Previsualizar el build
```

### 2. Lighthouse Audit
- Abre Chrome DevTools
- Ve a Lighthouse tab
- Run audit para Performance, SEO, Accessibility

### 3. Comprimir imágenes
Si añades más imágenes, usa:
- [TinyPNG](https://tinypng.com/)
- [Squoosh](https://squoosh.app/)

---

## Analytics (Opcional)

### Google Analytics 4

1. Crea una propiedad en [analytics.google.com](https://analytics.google.com)

2. Añade el script en `index.html`:
```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## Monitoreo

- **Uptime:** [UptimeRobot](https://uptimerobot.com/) (gratis)
- **Analytics:** Google Analytics 4
- **Error tracking:** [Sentry](https://sentry.io/) (opcional)

---

## Checklist Pre-Launch

- [ ] Build local sin errores (`npm run build`)
- [ ] Lighthouse score > 90 en todas las categorías
- [ ] Todas las imágenes optimizadas
- [ ] Meta tags SEO verificados
- [ ] QR code funciona correctamente
- [ ] Enlaces a Google Play funcionan
- [ ] Responsive en móvil, tablet y desktop
- [ ] Favicon visible
- [ ] SSL configurado (automático en Vercel/Netlify)

---

## Soporte

Para problemas de deployment:
- Vercel: [vercel.com/docs](https://vercel.com/docs)
- Netlify: [docs.netlify.com](https://docs.netlify.com)
- GitHub Issues: [github.com/HispalTechSL/GasCompareWeb/issues](https://github.com/HispalTechSL/GasCompareWeb/issues)
