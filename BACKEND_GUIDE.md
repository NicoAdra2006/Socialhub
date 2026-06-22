# Backend con Node.js/Express - Guía de Extensión

Este documento explica cómo agregar un backend real a SocialHub usando Node.js y Express.

## 📋 Requisitos Previos

- Node.js instalado (v14 o superior)
- npm o yarn
- Conocimientos básicos de JavaScript y REST APIs

## 🚀 Instalación Inicial

### 1. Crear estructura de carpetas

```bash
# En la raíz del proyecto
mkdir backend
cd backend
npm init -y
```

### 2. Instalar dependencias

```bash
npm install express cors dotenv bcryptjs jsonwebtoken mongoose
npm install --save-dev nodemon
```

### 3. Crear archivos base

```
backend/
├── server.js
├── .env
├── .gitignore
├── routes/
│   ├── auth.js
│   ├── posts.js
│   ├── users.js
│   └── messages.js
├── models/
│   ├── User.js
│   ├── Post.js
│   ├── Comment.js
│   └── Message.js
└── middleware/
    └── auth.js
```

## 📝 Código de Ejemplo

### server.js

```javascript
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (opcional - puedes usar tu propia BD)
// mongoose.connect(process.env.MONGODB_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true
// });

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/users', require('./routes/users'));
app.use('/api/messages', require('./routes/messages'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server corriendo en puerto ${PORT}`);
});
```

### .env

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/socialhub
JWT_SECRET=tu_clave_secreta_aqui
NODE_ENV=development
```

### routes/auth.js

```javascript
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Simulamos una base de datos en memoria
const users = [];

// Registro
router.post('/register', async (req, res) => {
    try {
        const { name, username, email, password } = req.body;

        // Validar que el usuario no exista
        if (users.find(u => u.email === email)) {
            return res.status(400).json({ message: 'Usuario ya existe' });
        }

        // Hashear contraseña
        const hashedPassword = await bcrypt.hash(password, 10);

        // Crear usuario
        const newUser = {
            id: users.length + 1,
            name,
            username,
            email,
            password: hashedPassword,
            avatar: name.substring(0, 2).toUpperCase(),
            bio: '',
            followers: 0,
            following: 0,
            createdAt: new Date()
        };

        users.push(newUser);

        res.status(201).json({
            message: 'Usuario creado exitosamente',
            user: { ...newUser, password: undefined }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar usuario
        const user = users.find(u => u.email === email);
        if (!user) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        // Verificar contraseña
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Credenciales inválidas' });
        }

        // Generar token
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.json({
            message: 'Login exitoso',
            token,
            user: { ...user, password: undefined }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
```

### middleware/auth.js

```javascript
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ message: 'Token no proporcionado' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token inválido' });
    }
};

module.exports = authMiddleware;
```

### routes/posts.js

```javascript
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

// Simulamos BD en memoria
const posts = [];

// Obtener todos los posts
router.get('/', (req, res) => {
    try {
        res.json(posts.sort((a, b) => b.createdAt - a.createdAt));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Crear post
router.post('/', auth, (req, res) => {
    try {
        const { content, image } = req.body;

        if (!content) {
            return res.status(400).json({ message: 'El contenido es requerido' });
        }

        const newPost = {
            id: posts.length + 1,
            userId: req.userId,
            content,
            image: image || null,
            likes: 0,
            comments: 0,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        posts.push(newPost);

        res.status(201).json({
            message: 'Post creado',
            post: newPost
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Obtener post por ID
router.get('/:id', (req, res) => {
    try {
        const post = posts.find(p => p.id === parseInt(req.params.id));

        if (!post) {
            return res.status(404).json({ message: 'Post no encontrado' });
        }

        res.json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Like a post
router.post('/:id/like', auth, (req, res) => {
    try {
        const post = posts.find(p => p.id === parseInt(req.params.id));

        if (!post) {
            return res.status(404).json({ message: 'Post no encontrado' });
        }

        post.likes++;

        res.json({
            message: 'Like agregado',
            post
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Eliminar post
router.delete('/:id', auth, (req, res) => {
    try {
        const index = posts.findIndex(p => p.id === parseInt(req.params.id));

        if (index === -1) {
            return res.status(404).json({ message: 'Post no encontrado' });
        }

        const deletedPost = posts.splice(index, 1);

        res.json({
            message: 'Post eliminado',
            post: deletedPost[0]
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
```

## 🔄 Conectar Frontend con Backend

### Modificar js/data.js para usar API

```javascript
class DataManager {
    constructor() {
        this.apiUrl = 'http://localhost:5000/api';
        this.token = localStorage.getItem('token');
        // ... resto del código
    }

    async createPost(content, image = null) {
        try {
            const response = await fetch(`${this.apiUrl}/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.token}`
                },
                body: JSON.stringify({ content, image })
            });

            const data = await response.json();
            this.posts.unshift(data.post);
            return data.post;
        } catch (error) {
            console.error('Error creando post:', error);
        }
    }

    async getPosts() {
        try {
            const response = await fetch(`${this.apiUrl}/posts`);
            const data = await response.json();
            this.posts = data;
            return this.posts;
        } catch (error) {
            console.error('Error obteniendo posts:', error);
        }
    }

    async login(email, password) {
        try {
            const response = await fetch(`${this.apiUrl}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();
            
            if (data.token) {
                this.token = data.token;
                localStorage.setItem('token', data.token);
                this.currentUser = data.user;
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error en login:', error);
            return false;
        }
    }
}
```

## 📦 package.json scripts

```json
{
    "scripts": {
        "start": "node server.js",
        "dev": "nodemon server.js",
        "test": "jest"
    }
}
```

## 🚀 Ejecutar el Backend

```bash
# Desarrollo (con recargas automáticas)
npm run dev

# Producción
npm start
```

## 🗄️ Bases de Datos Recomendadas

### MongoDB
```bash
npm install mongoose

# Código de conexión
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/socialhub', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});
```

### PostgreSQL
```bash
npm install pg sequelize

# Usar Sequelize ORM
```

### Firebase
```bash
npm install firebase-admin
```

## 🔐 Seguridad

- ✅ Encripta contraseñas con bcryptjs
- ✅ Usa JWT para autenticación
- ✅ Valida inputs en el servidor
- ✅ Usa HTTPS en producción
- ✅ Implementa rate limiting

## 📡 CORS

```javascript
app.use(cors({
    origin: ['http://localhost:3000', 'https://tudominio.com'],
    credentials: true
}));
```

## 📖 Recursos Útiles

- Express Docs: https://expressjs.com/
- MongoDB: https://www.mongodb.com/
- JWT: https://jwt.io/
- Bcryptjs: https://www.npmjs.com/package/bcryptjs

---

¡Ahora puedes expandir SocialHub con un backend robusto!
