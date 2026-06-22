# Guía de Despliegue - SocialHub

Cómo publicar tu red social en internet de forma gratuita o paga.

## 🚀 Opciones de Despliegue (Solo Frontend)

Para desplegar solo el frontend, tienes varias opciones gratuitas:

### Opción 1: GitHub Pages (Gratis)

1. **Sube a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tuusuario/socialhub.git
   git push -u origin main
   ```

2. **Activa GitHub Pages**
   - Ve a Settings → Pages
   - Branch: main
   - Folder: / (root)
   - Haz click en Save

3. Tu sitio estará en: `https://tuusuario.github.io/socialhub/`

### Opción 2: Netlify (Gratis)

1. Crea cuenta en https://netlify.com
2. Drag & drop la carpeta `carpeta sin título 2` al área de Netlify
3. ¡Listo! Tu app estará online automáticamente

Alternativa con CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir .
```

### Opción 3: Vercel (Gratis)

1. Ve a https://vercel.com
2. Importa tu repositorio de GitHub
3. Vercel detectará y desplegará automáticamente

### Opción 4: Firebase Hosting (Gratis)

```bash
npm install -g firebase-tools
firebase init hosting
firebase deploy
```

### Opción 5: Surge.sh (Gratis)

```bash
npm install --g surge
surge
# Sigue las instrucciones
```

---

## 🖥️ Despliegue con Backend (Node.js + Frontend)

### Opción 1: Heroku (Gratis con limitaciones)

1. **Crear archivo Procfile**
   ```
   web: node backend/server.js
   ```

2. **Instalar Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

3. **Desplegar**
   ```bash
   heroku create mi-socialhub
   heroku config:set JWT_SECRET=mi_clave_secreta
   git push heroku main
   ```

### Opción 2: Railway (Gratis y Fácil)

1. Ve a https://railway.app
2. Conecta tu repositorio GitHub
3. Railway automáticamente:
   - Detecta Node.js
   - Instala dependencias
   - Corre `npm start`

### Opción 3: Render (Gratis)

1. Crea cuenta en https://render.com
2. Nuevo servicio web → Conecta GitHub
3. Configura:
   - Build command: `npm install`
   - Start command: `npm start`

### Opción 4: DigitalOcean App Platform

1. Crea cuenta en https://www.digitalocean.com
2. App Platform → Create App
3. Conecta GitHub
4. Configura con docker o Node.js directo

### Opción 5: AWS (Pago, pero tiene free tier)

- EC2 para el servidor
- S3 para archivos estáticos
- RDS para base de datos

---

## 🗄️ Despliegue de Base de Datos

### MongoDB Atlas (Gratis - Cloud)

```bash
1. Ve a https://www.mongodb.com/cloud/atlas
2. Crea cluster gratis
3. Obtén connection string
4. Agrega a tu .env:
   MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/socialhub
```

### PostgreSQL en Heroku

```bash
heroku addons:create heroku-postgresql:hobby-dev
```

---

## 🔧 Configuración para Producción

### .env para producción

```
NODE_ENV=production
PORT=5000
MONGODB_URI=<tu_mongodb_url>
JWT_SECRET=<clave_muy_segura>
CORS_ORIGIN=https://tudominio.com
```

### Frontend - Cambiar API URL

En `js/data.js`:

```javascript
const API_URL = process.env.NODE_ENV === 'production' 
    ? 'https://tu-api.herokuapp.com/api'
    : 'http://localhost:5000/api';

class DataManager {
    constructor() {
        this.apiUrl = API_URL;
        // ...
    }
}
```

---

## 📊 Checklist de Despliegue

- [ ] Variables de entorno configuradas
- [ ] CORS habilitado correctamente
- [ ] Base de datos conectada
- [ ] Contraseñas encriptadas
- [ ] HTTPS forzado
- [ ] Logs configurados
- [ ] Backups habilitados
- [ ] Certificado SSL instalado

---

## 🎯 Dominio Personalizado

### Registrar dominio

- GoDaddy
- NameCheap
- Google Domains
- Hostinger

### Apuntar a tu hosting

**Para GitHub Pages:**
```
CNAME: tuusuario.github.io
```

**Para Netlify:**
```
ANAME/ALIAS: your-netlify-site.netlify.app
```

**Para tu servidor:**
```
A: 123.45.67.89 (tu IP)
```

---

## 📈 Monitoreo y Mantenimiento

### Herramientas útiles

- **Logs**: Papertrail, LogRocket
- **Monitoreo**: Sentry, New Relic
- **Uptime**: Uptime Robot, Pingdom
- **Analytics**: Google Analytics, Mixpanel

### Comando para logs en Heroku

```bash
heroku logs --tail
```

---

## 🚨 Solución de Problemas

### Error de CORS
```javascript
// Agregar a server.js
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));
```

### Base de datos no conecta
```bash
# Verificar credenciales
# Verificar whitelist de IP
# Verificar conexión de internet del servidor
```

### Puerto ya en uso
```bash
# Ver qué usa el puerto
lsof -i :5000

# Cambiar puerto
export PORT=3001
```

---

## 💰 Comparativa de Costos

| Servicio | Frontend | Backend | Base Datos | Precio |
|----------|----------|---------|-----------|--------|
| GitHub Pages | ✅ Gratis | ❌ | ❌ | $0 |
| Netlify | ✅ Gratis | ⚠️ Functions | ❌ | $0-50 |
| Heroku | ✅ Gratis | ✅ Gratis | ✅ Gratis | $0-50 |
| Railway | ✅ Gratis | ✅ Gratis | ✅ Gratis | $0-30 |
| Vercel | ✅ Gratis | ✅ Gratis | ❌ | $0-40 |
| DigitalOcean | ✅ Pago | ✅ Pago | ✅ Pago | $5-50 |
| AWS | ✅ Pago | ✅ Pago | ✅ Pago | $10-100+ |

---

## ✅ Pasos Rápidos (Recomendado)

### Setup Rápido con Netlify + MongoDB Atlas

```bash
# 1. Crea cuenta en Netlify y MongoDB Atlas
# 2. Conecta MongoDB
# 3. Sube a GitHub
# 4. Conecta en Netlify
# 5. Agrega variables de entorno
# 6. Deploy automático

# Total de tiempo: 15 minutos
# Costo: GRATIS
```

---

## 📚 Recursos Adicionales

- Documentación Heroku: https://devcenter.heroku.com/
- Documentación Vercel: https://vercel.com/docs
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- GitHub Pages: https://pages.github.com/

---

¡Tu red social está lista para ser compartida con el mundo! 🌍
