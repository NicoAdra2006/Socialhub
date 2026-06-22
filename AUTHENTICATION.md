# 🔐 Sistema de Autenticación - SocialHub

## Resumen

El sistema de autenticación es **obligatorio** para acceder a la aplicación. Todos los datos de la cuenta se guardan localmente en el navegador.

## 🎯 Características del Sistema de Autenticación

✅ **Registro de Usuarios** - Crear cuenta con nombre, apellido, email y contraseña
✅ **Login Seguro** - Inicio de sesión con email y contraseña
✅ **Persistencia** - La sesión se mantiene al recargar la página
✅ **Logout** - Cerrar sesión con un click
✅ **Validaciones** - Validación de campos y contraseñas

## 📝 Cómo Usar

### Opción 1: Registrarse (Nueva Cuenta)

1. Abre la app
2. Haz click en **"¿No tienes cuenta? Regístrate"**
3. Completa los campos:
   - **Nombre**: Tu nombre
   - **Apellido**: Tu apellido
   - **Correo**: Tu email
   - **Contraseña**: Mínimo 6 caracteres
   - **Confirmar Contraseña**: Repite la contraseña
4. Haz click en **"Crear Cuenta"**
5. ¡Automáticamente iniciarás sesión!

### Opción 2: Iniciar Sesión (Cuenta Existente)

1. Abre la app
2. Completa los campos:
   - **Correo**: Tu email registrado
   - **Contraseña**: Tu contraseña
3. Haz click en **"Iniciar Sesión"**

### Cerrar Sesión

1. En la barra lateral, haz click en **"Cerrar Sesión"**
2. Serás redirigido a la pantalla de login

## 👤 Usuario de Demo

Para probar rápidamente sin registrarse, usa:

**Email:** demo@example.com
**Contraseña:** 123456

## 🔒 Seguridad

- Las contraseñas se procesan con hash (no se guardan en texto plano)
- Los datos se guardan en localStorage del navegador
- Cada usuario tiene su propia sesión independiente

## ⚙️ Validaciones

### Registro
- ❌ El nombre, apellido y email son obligatorios
- ❌ La contraseña debe tener mínimo 6 caracteres
- ❌ Las contraseñas deben coincidir
- ❌ No se puede usar un email ya registrado
- ✅ Los datos se validan en el cliente y en el servidor

### Login
- ❌ El email y contraseña son obligatorios
- ❌ El email debe coincidir con una cuenta registrada
- ❌ La contraseña debe ser correcta
- ✅ Se muestra un mensaje de error si fallan las credenciales

## 📊 Datos Guardados

### Información de Usuario
- Nombre
- Apellido
- Email (único para cada usuario)
- Contraseña (hasheada)
- Fecha de creación
- Username (automático, basado en email)
- Avatar (iniciales del nombre)

### Información de Sesión
- Datos del usuario actualmente logueado
- Se guarda en localStorage como "currentUser"
- Persiste al recargar la página

## 🔄 Flujo de Autenticación

```
┌─────────────────────────────────┐
│  Usuario abre la app            │
│  (Sin sesión activa)            │
└──────────────┬──────────────────┘
               │
               ▼
    ┌──────────────────────┐
    │  Pantalla de Login   │
    └─┬────────────────┬───┘
      │                │
    ┌─┘──┐            ┌┴───┐
    │Login           Register
    │                       │
    ▼                       ▼
 ┌──────────┐          ┌─────────────┐
 │Verificar │          │Crear Cuenta │
 │Credenciales         │ y Login Auto│
 └────┬─────┘          └──────┬──────┘
      │                       │
      └───────────┬───────────┘
                  │
                  ▼
        ┌──────────────────────┐
        │  Aplicación Activa   │
        │  (Con Sesión)        │
        └──────────────────────┘
```

## 💾 Almacenamiento Local

Los datos se guardan en `localStorage` bajo la clave `socialHubData`:

```javascript
{
    registeredUsers: [
        {
            id: "user-123456",
            firstName: "Juan",
            lastName: "Pérez",
            email: "juan@example.com",
            password: "hash_encriptado"
        }
    ],
    currentUser: {
        id: 0,
        name: "Juan Pérez",
        email: "juan@example.com",
        // ... más datos
    }
}
```

## 🔧 Personalizar

### Cambiar Requisitos de Contraseña

Edita en `js/data.js` la función `register()`:

```javascript
if (password.length < 8) { // Cambiar de 6 a 8
    return { success: false, message: 'Contraseña muy corta' };
}
```

### Agregar Más Campos

En `index.html`, agrega un nuevo input:
```html
<div class="form-group">
    <input type="text" id="registerPhone" placeholder="Teléfono">
</div>
```

Luego en `js/data.js`, actualiza la función `register()`:
```javascript
register(firstName, lastName, email, password, phone) {
    // ... agregar validación
    const newUser = {
        // ...
        phone: phone
    };
}
```

## ⚠️ Importante

- Los datos se guardan **solo en el navegador local**
- Si limpias el cache/localStorage, **se perderán todas las cuentas**
- Esto es para demostración. En producción, usa una base de datos real

## 🐛 Troubleshooting

### "Correo o contraseña incorrectos"
- Verifica que estés usando el email correcto
- Verifica que la contraseña sea exacta (mayúsculas/minúsculas)

### "Este correo ya está registrado"
- El email ya existe en el sistema
- Usa otro email o intenta hacer login

### "Las contraseñas no coinciden"
- Asegúrate de escribir la misma contraseña dos veces
- Los espacios en blanco cuentan

### No puedo hacer login después de registrar
- El registro automáticamente hace login
- Si no funciona, recarga la página e intenta login manual

---

¡Tu red social está protegida por autenticación! 🔐
