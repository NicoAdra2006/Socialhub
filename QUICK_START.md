# 🚀 Quick Start - Comienza en 5 Minutos

## 1. Abre la Aplicación

- Abre `index.html` en tu navegador web
- ¡La aplicación está lista para usar!

## 2. Explora el Menú

```
🏠 Inicio      → Ver publicaciones de usuarios que sigues
🔍 Explorar    → Buscar nuevos usuarios
💬 Mensajes    → Chat privado
👤 Perfil      → Tu información y publicaciones
```

## 3. Crea tu Primera Publicación

1. Haz click en **"Crear Publicación"**
2. Escribe algo interesante
3. (Opcional) Agrega URL de imagen
4. Haz click en **"Publicar"**

## 4. Sigue Usuarios

1. Ve a **Explorar**
2. Busca un usuario (ej: "juan")
3. Haz click en **"Seguir"**
4. Sus posts aparecerán en tu feed

## 5. Interactúa con Publicaciones

- **❤️ Me gusta** - Haz click para dar like
- **💬 Comentar** - Ver y añadir comentarios
- **📤 Compartir** - Compartir publicación

---

## 📱 Usuarios de Prueba

Prueba seguir a estos usuarios:

- **@juanperez** - Fotógrafo (1,250 followers)
- **@mariagarcia** - Diseñadora (892 followers)  
- **@carloslopez** - Desarrollador (567 followers)
- **@anamartinez** - Nutricionista (2,100 followers)

---

## 💡 Consejos Útiles

### Usar Hashtags
Agrega `#viajes #fotografia` en tus publicaciones para que salgan en tendencias

### Mencionar Usuarios
Escribe `@usuario` para mencionarlos en comentarios

### Ver Tendencias
Mira la barra derecha para ver hashtags populares

### Enviar Mensajes
1. Ve a **Mensajes**
2. Selecciona un usuario
3. Escribe y envía tu mensaje

---

## 🎨 Personalizar

### Cambiar tu Información

Edita en `js/data.js`:
```javascript
this.currentUser = {
    name: 'Tu Nombre',
    username: 'tuusuario',
    bio: 'Tu biografía',
    // ...
}
```

### Cambiar Colores

En `css/style.css`, modifica:
```css
:root {
    --primary: #0095f6;      /* Cambiar color azul */
    --danger: #ed4956;       /* Cambiar color rojo */
    /* ... */
}
```

---

## 🎯 Próximos Pasos

### Después de Explorar

1. **Lee la documentación completa** → `README.md`
2. **Revisa ejemplos de extensión** → `js/examples.js`
3. **Agrega un backend** → `BACKEND_GUIDE.md`
4. **Despliega online** → `DEPLOYMENT_GUIDE.md`

### Características que Puedes Agregar

- [ ] Historias (Stories)
- [ ] Reels/Videos
- [ ] Filtros de fotos
- [ ] Búsqueda avanzada
- [ ] Modo oscuro
- [ ] Notificaciones
- [ ] Sistema de reportes
- [ ] Verificación de usuarios

---

## 📞 Ayuda Rápida

### ¿Cómo creo una publicación?
→ Haz click en **Crear Publicación** en la barra lateral

### ¿Dónde puedo ver mis posts?
→ Ve a **Perfil** y verás todas tus publicaciones

### ¿Cómo agrego una imagen?
→ En la modal de publicación, pega la URL completa de la imagen

### ¿Cómo veo mis mensajes?
→ Ve a **Mensajes** y selecciona una conversación

### ¿Los datos se guardan?
→ Sí, en localStorage de tu navegador (local en tu computadora)

### ¿Puedo compartir esta aplicación?
→ Sí, sube los archivos a un hosting y comparte el link

---

## 🔗 Atajos Útiles

| Acción | Resultado |
|--------|-----------|
| Click en usuario | Ver perfil |
| Click en hashtag | Ver posts con ese hashtag |
| Click en trending item | Buscar ese trending |
| Enter en mensaje | Enviar mensaje |
| ESC | Cerrar modals |

---

## 💾 Datos Guardados

Tu aplicación guarda automáticamente:

✅ Todas tus publicaciones
✅ Likes y comentarios
✅ Mensajes
✅ Seguimientos
✅ Información de perfil

Los datos se guardan en tu navegador y persisten entre sesiones.

**⚠️ Nota:** Si limpias el cache/localStorage, se borrarán todos los datos.

---

## 🐛 Troubleshooting Rápido

| Problema | Solución |
|----------|----------|
| Datos no se guardan | Asegúrate que localStorage está habilitado |
| Las imágenes no cargan | Usa URLs completas (https://...) |
| El chat no funciona | Sigue al usuario antes de enviar mensajes |
| No veo publicaciones | Sigue más usuarios para popular tu feed |
| App lenta | Borra datos muy antiguos o usa navegador más moderno |

---

## ✨ Funcionalidades Secretas

- Prueba escribir `#trending` en una publicación
- Menciona a `@juanperez` en un comentario
- Busca usuarios con espacios en su nombre
- Los hashtags se cuentan automáticamente para tendencias

---

## 🎓 Aprende Más

- **JavaScript**: https://developer.mozilla.org/es/docs/Web/JavaScript
- **HTML/CSS**: https://developer.mozilla.org/es/docs/Web
- **APIs REST**: https://jsonplaceholder.typicode.com/
- **Diseño UI**: https://www.figma.com/

---

¡Listo para empezar! 🎉

**Pregunta frecuente:** "¿Cuánto tiempo toma aprenderlo?"
→ Puedes entender todo en 1-2 horas leyendo el código.

**¿Es difícil personalizar?**
→ No, es JavaScript simple. Todo está comentado.

**¿Puedo venderlo?**
→ Sí, es código tuyo. Haz lo que quieras con él.

---

¡Diviértete creando tu propia red social! 🚀✨
