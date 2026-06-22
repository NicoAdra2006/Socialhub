// Data Management System
class DataManager {
    constructor() {
        this.currentUser = null;
        this.registeredUsers = [];
        this.users = [];
        this.posts = [];
        this.messages = [];
        this.follows = [];
        this.likes = [];
        this.comments = [];
        this.loadFromStorage();
        this.initializeRegisteredUsers();
        this.initializeSampleData();
    }

    // ===== SIMPLE HASH FOR PASSWORDS =====
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(16);
    }

    // ===== AUTHENTICATION METHODS =====
    initializeRegisteredUsers() {
        const initialUsers = (typeof window !== 'undefined' && typeof loadInitialUserDatabase === 'function')
            ? loadInitialUserDatabase()
            : [];

        if (this.registeredUsers.length === 0) {
            if (initialUsers.length > 0) {
                this.registeredUsers = initialUsers.map(user => ({
                    ...user,
                    password: this.hashPassword(user.password),
                    role: user.role || (user.email === 'nico@example.com' ? 'admin' : 'user'),
                    isAdmin: !!user.isAdmin || user.email === 'nico@example.com'
                }));
            } else {
                // Usuario de demo para pruebas rápidas
                this.registeredUsers.push({
                    id: 'demo-1',
                    firstName: 'Demo',
                    lastName: 'User',
                    email: 'demo@example.com',
                    password: this.hashPassword('123456'),
                    role: 'user',
                    isAdmin: false
                });
            }
        }
    }

    register(firstName, lastName, email, password) {
        // Validaciones
        if (!firstName || !lastName || !email || !password) {
            return { success: false, message: 'Todos los campos son obligatorios' };
        }

        if (password.length < 6) {
            return { success: false, message: 'La contraseña debe tener al menos 6 caracteres' };
        }

        if (this.registeredUsers.find(u => u.email === email)) {
            return { success: false, message: 'Este correo ya está registrado' };
        }

        const newUser = {
            id: 'user-' + Date.now(),
            firstName,
            lastName,
            email,
            password: this.hashPassword(password),
            createdAt: new Date(),
            role: 'user',
            isAdmin: false
        };

        this.registeredUsers.push(newUser);
        this.saveToStorage();
        
        return { success: true, message: 'Registro exitoso', user: newUser };
    }

    login(email, password) {
        const user = this.registeredUsers.find(u => u.email === email);

        if (!user) {
            return { success: false, message: 'Correo o contraseña incorrectos' };
        }

        const hashedPassword = this.hashPassword(password);
        if (user.password !== hashedPassword) {
            return { success: false, message: 'Correo o contraseña incorrectos' };
        }

        this.currentUser = {
            id: 0,
            name: `${user.firstName} ${user.lastName}`,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            username: user.email.split('@')[0].toLowerCase(),
            bio: 'Bienvenido a SocialHub 🎉',
            avatar: user.firstName.substring(0, 1).toUpperCase() + user.lastName.substring(0, 1).toUpperCase(),
            followers: 0,
            following: 0,
            role: user.role || 'user',
            isAdmin: !!user.isAdmin,
            registeredUserId: user.id
        };

        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        return { success: true, message: 'Sesión iniciada', user: this.currentUser };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    getCurrentUser() {
        if (!this.currentUser && localStorage.getItem('currentUser')) {
            this.currentUser = JSON.parse(localStorage.getItem('currentUser'));
        }
        return this.currentUser;
    }

    isAuthenticated() {
        return this.currentUser !== null;
    }

    isAdmin() {
        return this.currentUser?.isAdmin === true;
    }

    getAllRegisteredUsers() {
        return this.isAdmin() ? this.registeredUsers : [];
    }

    initializeSampleData() {
        if (this.users.length === 0) {
            this.users = [
                {
                    id: 1,
                    name: 'Juan Pérez',
                    username: 'juanperez',
                    bio: 'Fotógrafo y viajero 📸✈️',
                    avatar: 'JP',
                    followers: 1250,
                    following: 450,
                    email: 'juan@example.com'
                },
                {
                    id: 2,
                    name: 'María García',
                    username: 'mariagarcia',
                    bio: 'Diseñadora gráfica | Amante del arte',
                    avatar: 'MG',
                    followers: 892,
                    following: 320,
                    email: 'maria@example.com'
                },
                {
                    id: 3,
                    name: 'Carlos López',
                    username: 'carloslopez',
                    bio: 'Desarrollador Full Stack 💻',
                    avatar: 'CL',
                    followers: 567,
                    following: 289,
                    email: 'carlos@example.com'
                },
                {
                    id: 4,
                    name: 'Ana Martínez',
                    username: 'anamartinez',
                    bio: 'Nutricionista | Estilo de vida saludable 🥗',
                    avatar: 'AM',
                    followers: 2100,
                    following: 156,
                    email: 'ana@example.com'
                }
            ];

            // Set current user
            this.currentUser = {
                id: 0,
                name: 'Mi Perfil',
                username: 'miusuario',
                bio: 'Bienvenido a SocialHub 🎉',
                avatar: 'MP',
                followers: 128,
                following: 340,
                email: 'usuario@example.com'
            };

            // Sample Posts
            this.posts = [
                {
                    id: 1,
                    userId: 1,
                    content: 'Acabamos de llegar al mejor atardecer del año. Qué vista increíble 🌅',
                    image: 'https://images.unsplash.com/photo-1495104046554-e3589f4d22be?w=600&h=400&fit=crop',
                    timestamp: new Date(Date.now() - 3600000),
                    likes: 342,
                    comments: 45
                },
                {
                    id: 2,
                    userId: 2,
                    content: 'Nuevo proyecto de diseño listo. Espero que les guste el concepto minimalista 🎨',
                    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
                    timestamp: new Date(Date.now() - 7200000),
                    likes: 289,
                    comments: 32
                },
                {
                    id: 3,
                    userId: 3,
                    content: 'Finalmente completé el proyecto. Fue un desafío interesante con React y Node.js 💪',
                    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
                    timestamp: new Date(Date.now() - 10800000),
                    likes: 156,
                    comments: 28
                },
                {
                    id: 4,
                    userId: 4,
                    content: 'Desayuno saludable y un día increíble comienza 🥗 Recuerden que la salud es lo primero',
                    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop',
                    timestamp: new Date(Date.now() - 14400000),
                    likes: 567,
                    comments: 89
                }
            ];

            // Sample Follows
            this.follows = [
                { followerId: 0, followingId: 1 },
                { followerId: 0, followingId: 2 },
                { followerId: 0, followingId: 3 },
                { followerId: 1, followingId: 0 },
                { followerId: 2, followingId: 0 },
                { followerId: 2, followingId: 1 },
                { followerId: 3, followingId: 1 }
            ];

            // Sample Likes
            this.likes = [
                { userId: 0, postId: 1 },
                { userId: 0, postId: 2 },
                { userId: 1, postId: 4 },
                { userId: 2, postId: 1 },
                { userId: 3, postId: 3 }
            ];

            // Sample Comments
            this.comments = [
                {
                    id: 1,
                    postId: 1,
                    userId: 2,
                    content: 'Qué lugar tan hermoso! Debo visitarlo pronto',
                    timestamp: new Date(Date.now() - 1800000)
                },
                {
                    id: 2,
                    postId: 1,
                    userId: 3,
                    content: 'Los colores del cielo en esta foto son increíbles',
                    timestamp: new Date(Date.now() - 3600000)
                },
                {
                    id: 3,
                    postId: 2,
                    userId: 0,
                    content: 'Me encanta el estilo minimalista, es muy moderno',
                    timestamp: new Date(Date.now() - 5400000)
                }
            ];

            // Sample Messages
            this.messages = [
                {
                    id: 1,
                    senderId: 1,
                    recipientId: 0,
                    content: 'Hola! Cómo estás?',
                    timestamp: new Date(Date.now() - 600000)
                },
                {
                    id: 2,
                    senderId: 0,
                    recipientId: 1,
                    content: 'Hola! Bien, gracias. Qué tal tu día?',
                    timestamp: new Date(Date.now() - 300000)
                },
                {
                    id: 3,
                    senderId: 2,
                    recipientId: 0,
                    content: 'Viste el nuevo proyecto que subí?',
                    timestamp: new Date(Date.now() - 1800000)
                }
            ];

            this.saveToStorage();
        }
    }

    // ===== USER METHODS =====
    getUserById(id) {
        if (id === 0) return this.currentUser;
        return this.users.find(u => u.id === id);
    }

    getUserByUsername(username) {
        if (this.currentUser.username === username) return this.currentUser;
        return this.users.find(u => u.username === username);
    }

    searchUsers(query) {
        const searchTerm = query.toLowerCase();
        return this.users.filter(u => 
            u.name.toLowerCase().includes(searchTerm) ||
            u.username.toLowerCase().includes(searchTerm)
        );
    }

    // ===== POST METHODS =====
    createPost(content, image = null) {
        const post = {
            id: Math.max(...this.posts.map(p => p.id), 0) + 1,
            userId: this.currentUser.id,
            content,
            image,
            timestamp: new Date(),
            likes: 0,
            comments: 0
        };
        this.posts.unshift(post);
        this.saveToStorage();
        return post;
    }

    getPosts(userId = null) {
        let posts = [...this.posts];
        
        if (userId !== null) {
            posts = posts.filter(p => p.userId === userId);
        } else {
            // For feed, show posts from followed users and current user
            const followingIds = this.getFollowing(this.currentUser.id).map(f => f.followingId);
            posts = posts.filter(p => followingIds.includes(p.userId) || p.userId === this.currentUser.id);
        }
        
        return posts.sort((a, b) => b.timestamp - a.timestamp);
    }

    deletePost(postId) {
        this.posts = this.posts.filter(p => p.id !== postId);
        this.likes = this.likes.filter(l => l.postId !== postId);
        this.comments = this.comments.filter(c => c.postId !== postId);
        this.saveToStorage();
    }

    // ===== LIKE METHODS =====
    likePost(postId) {
        if (!this.isPostLiked(postId)) {
            this.likes.push({ userId: this.currentUser.id, postId });
            const post = this.posts.find(p => p.id === postId);
            if (post) post.likes++;
            this.saveToStorage();
            return true;
        }
        return false;
    }

    unlikePost(postId) {
        this.likes = this.likes.filter(l => !(l.userId === this.currentUser.id && l.postId === postId));
        const post = this.posts.find(p => p.id === postId);
        if (post) post.likes--;
        this.saveToStorage();
    }

    isPostLiked(postId) {
        return this.likes.some(l => l.userId === this.currentUser.id && l.postId === postId);
    }

    getLikesCount(postId) {
        return this.likes.filter(l => l.postId === postId).length;
    }

    // ===== COMMENT METHODS =====
    addComment(postId, content) {
        const comment = {
            id: Math.max(...this.comments.map(c => c.id), 0) + 1,
            postId,
            userId: this.currentUser.id,
            content,
            timestamp: new Date()
        };
        this.comments.push(comment);
        const post = this.posts.find(p => p.id === postId);
        if (post) post.comments++;
        this.saveToStorage();
        return comment;
    }

    getComments(postId) {
        return this.comments
            .filter(c => c.postId === postId)
            .sort((a, b) => a.timestamp - b.timestamp);
    }

    deleteComment(commentId) {
        const comment = this.comments.find(c => c.id === commentId);
        if (comment) {
            const post = this.posts.find(p => p.id === comment.postId);
            if (post) post.comments--;
            this.comments = this.comments.filter(c => c.id !== commentId);
            this.saveToStorage();
        }
    }

    // ===== FOLLOW METHODS =====
    followUser(userId) {
        if (!this.isFollowing(userId)) {
            this.follows.push({ followerId: this.currentUser.id, followingId: userId });
            const user = this.getUserById(userId);
            if (user) user.followers++;
            this.currentUser.following++;
            this.saveToStorage();
            return true;
        }
        return false;
    }

    unfollowUser(userId) {
        this.follows = this.follows.filter(f => !(f.followerId === this.currentUser.id && f.followingId === userId));
        const user = this.getUserById(userId);
        if (user) user.followers--;
        this.currentUser.following--;
        this.saveToStorage();
    }

    isFollowing(userId) {
        return this.follows.some(f => f.followerId === this.currentUser.id && f.followingId === userId);
    }

    getFollowing(userId) {
        return this.follows.filter(f => f.followerId === userId);
    }

    getFollowers(userId) {
        return this.follows.filter(f => f.followingId === userId);
    }

    // ===== MESSAGE METHODS =====
    sendMessage(recipientId, content) {
        const message = {
            id: Math.max(...this.messages.map(m => m.id), 0) + 1,
            senderId: this.currentUser.id,
            recipientId,
            content,
            timestamp: new Date()
        };
        this.messages.push(message);
        this.saveToStorage();
        return message;
    }

    getConversations() {
        const userIds = new Set();
        this.messages.forEach(m => {
            if (m.senderId === this.currentUser.id) userIds.add(m.recipientId);
            if (m.recipientId === this.currentUser.id) userIds.add(m.senderId);
        });
        return Array.from(userIds).map(id => this.getUserById(id));
    }

    getConversationMessages(userId) {
        return this.messages
            .filter(m => 
                (m.senderId === this.currentUser.id && m.recipientId === userId) ||
                (m.senderId === userId && m.recipientId === this.currentUser.id)
            )
            .sort((a, b) => a.timestamp - b.timestamp);
    }

    // ===== STORAGE METHODS =====
    saveToStorage() {
        const data = {
            registeredUsers: this.registeredUsers,
            currentUser: this.currentUser,
            users: this.users,
            posts: this.posts,
            messages: this.messages,
            follows: this.follows,
            likes: this.likes,
            comments: this.comments
        };
        localStorage.setItem('socialHubData', JSON.stringify(data));
    }

    loadFromStorage() {
        const data = localStorage.getItem('socialHubData');
        if (data) {
            const parsed = JSON.parse(data);
            this.registeredUsers = parsed.registeredUsers || [];
            this.currentUser = parsed.currentUser;
            this.users = parsed.users;
            this.posts = parsed.posts.map(p => ({
                ...p,
                timestamp: new Date(p.timestamp)
            }));
            this.messages = parsed.messages.map(m => ({
                ...m,
                timestamp: new Date(m.timestamp)
            }));
            this.follows = parsed.follows;
            this.likes = parsed.likes;
            this.comments = parsed.comments.map(c => ({
                ...c,
                timestamp: new Date(c.timestamp)
            }));
        }
    }

    // ===== TRENDING METHODS =====
    getTrending() {
        const hashtagMap = {};
        this.posts.forEach(post => {
            const hashtags = post.content.match(/#\w+/g) || [];
            hashtags.forEach(tag => {
                hashtagMap[tag] = (hashtagMap[tag] || 0) + 1;
            });
        });

        return Object.entries(hashtagMap)
            .map(([tag, count]) => ({ tag, posts: count }))
            .sort((a, b) => b.posts - a.posts)
            .slice(0, 5);
    }
}

// Initialize Global Data Manager
const dataManager = new DataManager();
