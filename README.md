# SocialHub - Red Social tipo Instagram

Una red social completamente funcional desarrollada en JavaScript puro, sin dependencias externas. Incluye todas las características principales de una plataforma social.

## 🎯 Características Implementadas

✅ **Feed de Publicaciones** - Ver publicaciones de usuarios que sigues
✅ **Crear/Editar Publicaciones** - Publicar contenido con texto e imágenes
✅ **Sistema de Likes** - Me gusta en publicaciones
✅ **Comentarios** - Comentar en posts
✅ **Perfil de Usuario** - Ver perfil con publicaciones y estadísticas
✅ **Seguir/Dejar de Seguir** - Sistema de seguimiento
✅ **Búsqueda de Usuarios** - Encontrar y explorar otros usuarios
✅ **Sistema de Mensajes** - Chat privado entre usuarios
✅ **Tendencias** - Hashtags más populares
✅ **Badge de Verificación** - Usuarios con 1000+ seguidores tienen ✓
✅ **Almacenamiento Local** - Los datos se guardan en localStorage

## 📁 Estructura del Proyecto

```
/
├── index.html           # Estructura HTML principal
├── css/
│   └── style.css       # Estilos CSS completos
└── js/
    ├── data.js         # Sistema de gestión de datos
    └── app.js          # Controlador principal de la app
```

## 🚀 Cómo Usar

### Abrir la Aplicación
1. Abre `index.html` en tu navegador web
2. ¡La app está lista para usar!

### Funciones Principales

#### 🏠 Inicio (Feed)
- Ver publicaciones de usuarios que sigues
- Hacer click en ❤️ para dar like
- Hacer click en 💬 para ver comentarios
- Escribir comentarios en las publicaciones

#### ➕ Crear Publicación
- Click en "Crear Publicación"
- Escribe tu contenido
- (Opcional) Añade una URL de imagen
- Click en "Publicar"

#### 🔍 Explorar
- Busca usuarios por nombre o username
- Haz click en "Seguir" para seguir usuarios
- Los posts de usuarios seguidos aparecerán en tu feed

#### 💬 Mensajes
- Selecciona una conversación de la izquierda
- Escribe mensajes en tiempo real
- Los mensajes se guardan automáticamente

#### 👤 Perfil
- Ve tu información de usuario
- Mira todas tus publicaciones
- Comparte tu perfil con otros

#### 📈 Tendencias
- En la barra lateral derecha ves los hashtags populares
- Click en un hashtag para ver posts relacionados
- Los hashtags se actualizan según el contenido

## 💾 Almacenamiento de Datos

Todos los datos se almacenan en **localStorage** del navegador:
- Usuarios
- Publicaciones
- Mensajes
- Seguimientos
- Likes
- Comentarios

**Nota**: Los datos se pierden si limpias el cache/localStorage del navegador.

## 👥 Usuarios de Prueba

La app viene con usuarios de ejemplo:

| Usuario | Username | Email |
|---------|----------|-------|
| Juan Pérez | @juanperez | juan@example.com |
| María García | @mariagarcia | maria@example.com |
| Carlos López | @carloslopez | carlos@example.com |
| Ana Martínez | @anamartinez | ana@example.com |

Tu usuario es: **Mi Perfil** (@miusuario)

## ✓ Badge de Verificación

Los usuarios con **1000 o más seguidores** automáticamente reciben un badge de verificación (✓) junto a su nombre.

### ¿Quiénes están verificados?

| Usuario | Seguidores | Estado |
|---------|-----------|--------|
| Juan Pérez | 1,250 | ✓ Verificado |
| Ana Martínez | 2,100 | ✓ Verificado |
| María García | 892 | Sin verificar |
| Carlos López | 567 | Sin verificar |

### Cómo se vé el Badge

- El badge aparece como un checkmark azul (✓) junto al nombre
- Aparece en: Feed, Búsqueda, Perfil y Mensajes
- Pasa el mouse sobre el badge para ver los seguidores exactos
- El badge se anima cuando pasas el mouse sobre él

### Personalizar el Límite de Verificación

Para cambiar el número de seguidores requerido, edita en `js/app.js`:

```javascript
getVerifiedBadge(user) {
    if (user.followers >= 1000) {  // Cambiar 1000 por otro número
        return ` <span class="verified-badge" title="Verificado - ${user.followers} seguidores">✓</span>`;
    }
    return '';
}
```

## 🎨 Personalización

### Cambiar Colores
En `css/style.css`, modifica las variables CSS:
```css
:root {
    --primary: #0095f6;           /* Color principal */
    --primary-dark: #0a66c2;      /* Color principal oscuro */
    --success: #31a24c;           /* Color de éxito */
    --danger: #ed4956;            /* Color de peligro */
    --bg-primary: #ffffff;        /* Fondo principal */
    --bg-secondary: #fafafa;      /* Fondo secundario */
    /* ... más variables ... */
}
```

### Cambiar Usuarios de Prueba
En `js/data.js`, en el método `initializeSampleData()`, modifica el array `users`:
```javascript
this.users = [
    {
        id: 1,
        name: 'Tu Nombre',
        username: 'tuusuario',
        bio: 'Tu biografía',
        avatar: 'TN',
        // ...
    }
]
```

## 🔧 Funcionalidades Técnicas

### DataManager (js/data.js)
Gestiona toda la lógica de datos:
- `createPost()` - Crear publicación
- `likePost()` / `unlikePost()` - Gestionar likes
- `addComment()` - Añadir comentario
- `followUser()` / `unfollowUser()` - Gestionar seguimientos
- `sendMessage()` - Enviar mensaje
- `searchUsers()` - Buscar usuarios
- `saveToStorage()` / `loadFromStorage()` - Persistencia

### SocialApp (js/app.js)
Controla la interfaz y las interacciones:
- `switchView()` - Cambiar entre vistas
- `renderFeed()` - Renderizar feed
- `publishPost()` - Publicar post
- `handleSearch()` - Buscar usuarios
- `openConversation()` - Abrir chat
- `toggleLike()` - Dar/quitar like

## 📱 Responsive Design

La aplicación es completamente responsiva:
- ✅ Desktop (3 columnas)
- ✅ Tablet (2 columnas)
- ✅ Mobile (1 columna)

## 🐛 Solucionar Problemas

### "Los datos no se guardan"
- Verifica que localStorage no esté deshabilitado en tu navegador
- En navegación privada, localStorage es temporal

### "Las imágenes no cargan"
- Usa URLs completas (https://...)
- Verifica que la URL sea válida

### "El chat no funciona"
- Asegúrate de seguir al usuario antes de enviar mensajes
- Los mensajes solo aparecen entre usuarios que se siguen

## 🚀 Características Futuras Sugeridas

- [ ] Autenticación real (backend)
- [ ] Base de datos (MongoDB/PostgreSQL)
- [ ] Sistema de notificaciones
- [ ] Subida de imágenes
- [ ] Historias (Stories)
- [ ] Reels/Videos
- [ ] Filtros de fotos
- [ ] Modo oscuro
- [ ] Búsqueda avanzada

## 📝 Licencia

Libre para usar y modificar

## 📧 Soporte

Si tienes preguntas, abre un issue o contacta al desarrollador.

---

**Disfruta usando SocialHub!** 🎉
