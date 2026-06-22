// Main App Controller
class SocialApp {
    constructor() {
        this.currentView = 'feed';
        this.selectedConversation = null;
        
        // Check if user is authenticated
        if (dataManager.isAuthenticated()) {
            this.renderApp();
        } else {
            this.setupAuthEventListeners();
        }
    }

    // ===== AUTHENTICATION =====
    setupAuthEventListeners() {
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');

        loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        registerForm.addEventListener('submit', (e) => this.handleRegister(e));
    }

    handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const errorDiv = document.getElementById('authError');

        const result = dataManager.login(email, password);

        if (result.success) {
            errorDiv.classList.remove('show');
            
            // Mostrar notificación de bienvenida
            this.showSuccessNotification(`¡Bienvenido ${result.user.firstName}!`);
            
            // Mostrar la app
            setTimeout(() => this.renderApp(), 1500);
        } else {
            errorDiv.textContent = result.message;
            errorDiv.classList.add('show');
        }
    }

    handleRegister(e) {
        e.preventDefault();
        
        const firstName = document.getElementById('registerFirstName').value;
        const lastName = document.getElementById('registerLastName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;
        const errorDiv = document.getElementById('authError');

        // Validar contraseñas
        if (password !== confirmPassword) {
            errorDiv.textContent = 'Las contraseñas no coinciden';
            errorDiv.classList.add('show');
            return;
        }

        const result = dataManager.register(firstName, lastName, email, password);

        if (result.success) {
            errorDiv.classList.remove('show');
            
            // Mostrar notificación de éxito
            this.showSuccessNotification(`¡Bienvenido ${firstName}! Cuenta creada exitosamente`);
            
            // Auto login después de registro
            const loginResult = dataManager.login(email, password);
            if (loginResult.success) {
                setTimeout(() => this.renderApp(), 1500);
            }
        } else {
            errorDiv.textContent = result.message;
            errorDiv.classList.add('show');
        }
    }

    showSuccessNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'auth-success-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">✓</span>
                <span class="notification-text">${message}</span>
            </div>
        `;
        document.body.appendChild(notification);
        
        // Animar entrada
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Remover después de 1.5 segundos
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 1200);
    }

    renderApp() {
        const authContainer = document.getElementById('authContainer');
        const mainApp = document.getElementById('mainApp');

        authContainer.classList.remove('active');
        
        // Renderizar la interfaz de la app
        this.renderMainInterface();
        
        this.init();
    }

    renderMainInterface() {
        const mainApp = document.getElementById('mainApp');
        
        mainApp.innerHTML = `
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
            <div class="logo">
                <h1>🎯 SocialHub</h1>
            </div>
            <nav class="nav-menu">
                <button class="nav-item active" data-view="feed">
                    <span class="icon">🏠</span>
                    <span>Inicio</span>
                </button>
                <button class="nav-item" data-view="search">
                    <span class="icon">🔍</span>
                    <span>Explorar</span>
                </button>
                <button class="nav-item" data-view="messages">
                    <span class="icon">💬</span>
                    <span>Mensajes</span>
                </button>
                <button class="nav-item" data-view="profile">
                    <span class="icon">👤</span>
                    <span>Perfil</span>
                </button>
                <button class="nav-item" data-view="settings">
                    <span class="icon">⚙️</span>
                    <span>Ajustes</span>
                </button>
            </nav>
            <button class="btn-primary btn-new-post">
                <span class="icon">➕</span>
                Crear Publicación
            </button>
            <button class="btn-secondary btn-logout" style="width: 100%; margin-top: 20px;">
                <span class="icon">🚪</span>
                Cerrar Sesión
            </button>
        </aside>

        <!-- Main Content -->
        <main class="main-content">
            <!-- Feed View -->
            <section id="feed" class="view active">
                <div class="feed-container">
                    <h2>Tu Feed</h2>
                    <div class="posts-container" id="postsContainer">
                        <!-- Posts will be inserted here -->
                    </div>
                </div>
            </section>

            <!-- Search View -->
            <section id="search" class="view">
                <div class="search-container">
                    <div class="search-box">
                        <input type="text" id="searchInput" placeholder="Buscar usuarios...">
                    </div>
                    <div class="search-results" id="searchResults"></div>
                </div>
            </section>

            <!-- Messages View -->
            <section id="messages" class="view">
                <div class="messages-container">
                    <div class="messages-header">
                        <h2>Mensajes</h2>
                        <button class="btn-secondary btn-new-message">Nuevo mensaje</button>
                    </div>
                    <div class="conversations-list" id="conversationsList"></div>
                    <div class="chat-area" id="chatArea">
                        <div class="no-chat">Selecciona una conversación o crea un nuevo mensaje</div>
                    </div>
                </div>
            </section>

            <!-- Profile View -->
            <section id="profile" class="view">
                <div class="profile-container" id="profileContainer"></div>
            </section>

            <!-- Settings View -->
            <section id="settings" class="view">
                <div class="settings-container" id="settingsContainer"></div>
            </section>
        </main>

        <!-- Right Sidebar - Trending -->
        <aside class="right-sidebar">
            <div class="trending-box">
                <h3>Tendencias</h3>
                <div class="trending-list" id="trendingList">
                    <!-- Trending will be inserted here -->
                </div>
            </div>
        </aside>
        `;

        // Agregar event listeners al botón de logout
        document.querySelector('.btn-logout').addEventListener('click', () => this.logout());
    }

    logout() {
        dataManager.logout();
        location.reload();
    }

    init() {
        this.setupEventListeners();
        this.renderFeed();
        this.updateTrending();
    }

    // ===== VERIFIED BADGE =====
    getVerifiedBadge(user) {
        if (user.followers >= 1000) {
            return ` <span class="verified-badge" title="Verificado - ${user.followers} seguidores">✓</span>`;
        }
        return '';
    }

    // ===== EVENT LISTENERS =====
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => this.switchView(e.target.closest('.nav-item').dataset.view));
        });

        // New Post Button
        document.querySelector('.btn-new-post').addEventListener('click', () => this.openNewPostModal());

        // Modal controls
        this.setupModalControls();

        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => this.handleSearch(e.target.value));

        // Trending click
        document.addEventListener('click', (e) => {
            if (e.target.closest('.trending-item')) {
                const hashtag = e.target.closest('.trending-item').querySelector('.trending-topic').textContent;
                this.searchHashtag(hashtag);
            }
        });

        // Post actions delegation
        document.addEventListener('click', (e) => {
            if (e.target.closest('.action-btn')) {
                this.handlePostAction(e);
            }
        });

        // Message input
        const messageInputField = document.getElementById('messageRecipient');
        if (messageInputField) {
            messageInputField.addEventListener('input', (e) => this.handleRecipientSearch(e.target.value));
        }

        // New message button
        const newMessageButton = document.querySelector('.btn-new-message');
        if (newMessageButton) {
            newMessageButton.addEventListener('click', () => this.openModal('messageModal'));
        }
    }

    setupModalControls() {
        document.querySelectorAll('.close-btn, .close-modal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) this.closeModal(modal.id);
            });
        });

        // New Post Modal
        document.getElementById('publishBtn').addEventListener('click', () => this.publishPost());

        // Message Modal
        document.getElementById('sendMessageBtn').addEventListener('click', () => this.sendMessage());

        // Close modal on background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal(modal.id);
            });
        });
    }

    // ===== VIEW MANAGEMENT =====
    switchView(viewName) {
        // Hide all views
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        
        // Show selected view
        const viewElement = document.getElementById(viewName);
        if (viewElement) {
            viewElement.classList.add('active');
            this.currentView = viewName;
        }

        // Update nav
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.view === viewName);
        });

        // Render view content
        switch (viewName) {
            case 'feed':
                this.renderFeed();
                break;
            case 'search':
                this.renderSearch();
                break;
            case 'messages':
                this.renderMessages();
                break;
            case 'profile':
                this.renderProfile();
                break;
            case 'settings':
                this.renderSettings();
                break;
        }
    }

    // ===== FEED =====
    renderFeed() {
        const posts = dataManager.getPosts();
        const container = document.getElementById('postsContainer');
        
        if (posts.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 40px;">No hay publicaciones en tu feed. Sigue a más usuarios.</p>';
            return;
        }

        container.innerHTML = posts.map(post => this.createPostElement(post)).join('');
    }

    createPostElement(post) {
        const user = dataManager.getUserById(post.userId);
        const isLiked = dataManager.isPostLiked(post.id);
        const likesCount = dataManager.getLikesCount(post.id);
        const comments = dataManager.getComments(post.id);

        const timeAgo = this.getTimeAgo(post.timestamp);

        return `
            <div class="post" data-post-id="${post.id}">
                <div class="post-header">
                    <div class="post-user">
                        <div class="avatar">${user.avatar}</div>
                        <div class="user-info">
                            <h3>${user.name}${this.getVerifiedBadge(user)}</h3>
                            <p>@${user.username} • ${timeAgo}</p>
                        </div>
                    </div>
                    <button class="post-menu">⋯</button>
                </div>
                
                ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image">` : ''}
                
                <div class="post-content">${this.linkifyText(post.content)}</div>
                
                <div class="post-stats">
                    <span>${likesCount} Me gusta</span>
                    <span>${comments.length} Comentarios</span>
                </div>
                
                <div class="post-actions">
                    <button class="action-btn ${isLiked ? 'liked' : ''}" data-action="like" data-post-id="${post.id}">
                        <span>${isLiked ? '❤️' : '🤍'}</span>
                        Me gusta
                    </button>
                    <button class="action-btn" data-action="comment" data-post-id="${post.id}">
                        <span>💬</span>
                        Comentar
                    </button>
                    <button class="action-btn" data-action="share" data-post-id="${post.id}">
                        <span>📤</span>
                        Compartir
                    </button>
                </div>
                
                ${comments.length > 0 ? `
                    <div class="comments-section">
                        ${comments.slice(-2).map(c => `
                            <div class="comment">
                                <span class="comment-author">${dataManager.getUserById(c.userId).username}</span>
                                <div class="comment-text">${c.content}</div>
                                <div class="comment-date">${this.getTimeAgo(c.timestamp)}</div>
                            </div>
                        `).join('')}
                        ${comments.length > 2 ? `<p style="font-size: 12px; color: var(--text-secondary); margin: 8px 0;">Ver todos los ${comments.length} comentarios</p>` : ''}
                        <div class="add-comment">
                            <input type="text" placeholder="Añade un comentario..." data-post-id="${post.id}" class="comment-input">
                            <button data-post-id="${post.id}" class="btn-add-comment">✓</button>
                        </div>
                    </div>
                ` : `
                    <div style="padding: 12px 16px; border-top: 1px solid var(--border);">
                        <div class="add-comment">
                            <input type="text" placeholder="Añade un comentario..." data-post-id="${post.id}" class="comment-input">
                            <button data-post-id="${post.id}" class="btn-add-comment">✓</button>
                        </div>
                    </div>
                `}
            </div>
        `;
    }

    handlePostAction(e) {
        const btn = e.target.closest('.action-btn');
        const postId = parseInt(btn.dataset.postId);
        const action = btn.dataset.action;

        switch (action) {
            case 'like':
                this.toggleLike(postId, btn);
                break;
            case 'comment':
                this.showPostDetail(postId);
                break;
            case 'share':
                alert('Función de compartir disponible pronto');
                break;
        }
    }

    toggleLike(postId, btn) {
        if (dataManager.isPostLiked(postId)) {
            dataManager.unlikePost(postId);
        } else {
            dataManager.likePost(postId);
        }
        this.renderFeed();
    }

    linkifyText(text) {
        return text
            .replace(/#(\w+)/g, '<span style="color: var(--primary); font-weight: 600;">#$1</span>')
            .replace(/@(\w+)/g, '<span style="color: var(--primary);">@$1</span>');
    }

    getTimeAgo(date) {
        const now = new Date();
        const diff = now - date;
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        const days = Math.floor(hours / 24);

        if (seconds < 60) return 'Hace poco';
        if (minutes < 60) return `Hace ${minutes}m`;
        if (hours < 24) return `Hace ${hours}h`;
        if (days < 7) return `Hace ${days}d`;
        
        return date.toLocaleDateString('es-ES');
    }

    // ===== NEW POST MODAL =====
    openNewPostModal() {
        this.openModal('newPostModal');
        document.getElementById('postContent').value = '';
        document.getElementById('postImage').value = '';
        document.getElementById('postContent').focus();
    }

    publishPost() {
        const content = document.getElementById('postContent').value.trim();
        const image = document.getElementById('postImage').value.trim();

        if (!content) {
            alert('Escribe algo antes de publicar');
            return;
        }

        dataManager.createPost(content, image || null);
        this.closeModal('newPostModal');
        this.renderFeed();
        alert('¡Publicación compartida!');
    }

    // ===== SEARCH =====
    renderSearch() {
        document.getElementById('searchInput').value = '';
        document.getElementById('searchResults').innerHTML = '';
    }

    handleSearch(query) {
        if (!query.trim()) {
            document.getElementById('searchResults').innerHTML = '';
            return;
        }

        const results = dataManager.searchUsers(query);
        const resultsContainer = document.getElementById('searchResults');

        if (results.length === 0) {
            resultsContainer.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No se encontraron usuarios</p>';
            return;
        }

        resultsContainer.innerHTML = results.map(user => `
            <div class="user-card">
                <div class="user-card-info">
                    <div class="avatar">${user.avatar}</div>
                    <div class="user-card-details">
                        <h4>${user.name}${this.getVerifiedBadge(user)}</h4>
                        <p>@${user.username}</p>
                        <p>${user.followers} seguidores</p>
                    </div>
                </div>
                <button class="btn-primary btn-follow" data-user-id="${user.id}">
                    ${dataManager.isFollowing(user.id) ? 'Siguiendo' : 'Seguir'}
                </button>
            </div>
        `).join('');
    }

    // ===== PROFILE =====
    renderProfile() {
        const user = dataManager.currentUser;
        const userPosts = dataManager.getPosts(user.id);

        const container = document.getElementById('profileContainer');
        container.innerHTML = `
            <div class="profile-header">
                <div class="profile-top">
                    <div class="profile-avatar">${user.avatarImage ? `<img src="${user.avatarImage}" alt="${user.name}" class="profile-avatar-img">` : user.avatar}</div>
                    <div class="profile-info">
                        <h2 class="profile-name">${user.name}${this.getVerifiedBadge(user)}</h2>
                        <p class="profile-username">@${user.username}</p>
                        <div class="profile-stats">
                            <div class="stat">
                                <div class="stat-number">${userPosts.length}</div>
                                <div class="stat-label">Publicaciones</div>
                            </div>
                            <div class="stat">
                                <div class="stat-number">${user.followers}</div>
                                <div class="stat-label">Seguidores</div>
                            </div>
                            <div class="stat">
                                <div class="stat-number">${user.following}</div>
                                <div class="stat-label">Siguiendo</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="profile-bio">${user.bio}</div>
            </div>
            
            <div style="background: white; border-radius: 8px; padding: 16px; margin-top: 20px;">
                <h3 style="margin-bottom: 16px;">Publicaciones</h3>
                ${userPosts.length === 0 ? 
                    '<p style="text-align: center; color: var(--text-secondary);">Sin publicaciones aún</p>' :
                    `<div class="profile-posts">
                        ${userPosts.map(post => `
                            <div class="profile-post-thumb">
                                ${post.image ? `<img src="${post.image}" alt="Post">` : '<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; color: white; font-size: 40px;">📸</div>'}
                            </div>
                        `).join('')}
                    </div>`
                }
            </div>
        `;
    }

    // ===== SETTINGS =====
    renderSettings() {
        const user = dataManager.currentUser;
        const container = document.getElementById('settingsContainer');
        const adminPanel = dataManager.isAdmin() ? `
                <div class="settings-section admin-panel">
                    <h3>Panel de Administrador</h3>
                    <p>Solo visible para el administrador.</p>
                    <div class="admin-card">
                        <h4>Usuarios registrados</h4>
                        <ul>
                            ${dataManager.getAllRegisteredUsers().map(u => `<li>${u.firstName} ${u.lastName} — ${u.email} ${u.isAdmin ? '(Admin)' : ''}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            ` : '';

        container.innerHTML = `
            <div class="settings-header">
                <h2>Ajustes de Perfil</h2>
                <p>Modifica tus datos y prueba herramientas IA para generar biografía o texto de publicación.</p>
            </div>
            <div class="settings-panel">
                <div class="settings-section">
                    <h3>Información personal</h3>
                    <div class="form-group">
                        <label>Nombre</label>
                        <input type="text" id="settingsFirstName" value="${user.firstName}">
                    </div>
                    <div class="form-group">
                        <label>Apellido</label>
                        <input type="text" id="settingsLastName" value="${user.lastName}">
                    </div>
                    <div class="form-group">
                        <label>Correo electrónico</label>
                        <input type="email" id="settingsEmail" value="${user.email}">
                    </div>
                    <div class="form-group">
                        <label>Biografía</label>
                        <textarea id="settingsBio">${user.bio}</textarea>
                    </div>
                    <div class="form-group">
                        <label>URL de avatar / foto</label>
                        <input type="text" id="settingsAvatarUrl" placeholder="https://..." value="${user.avatarImage || ''}">
                    </div>
                    <div class="settings-actions">
                        <button class="btn-secondary" id="generateBioBtn">Generar bio IA</button>
                        <button class="btn-primary" id="saveSettingsBtn">Guardar cambios</button>
                    </div>
                    <div class="settings-notice" id="settingsNotice"></div>
                </div>

                <div class="settings-section settings-ia">
                    <h3>Asistente IA</h3>
                    <p>Genera ideas de contenido automático o ajustes de perfil.</p>
                    <div class="form-group">
                        <label>Describe tu estilo o lo que quieres publicar</label>
                        <textarea id="aiPrompt" placeholder="Escribe algo como: viaje, nutrición, tecnología..."></textarea>
                    </div>
                    <div class="settings-actions">
                        <button class="btn-primary" id="generatePostBtn">Generar texto IA</button>
                    </div>
                    <div class="settings-result" id="aiResult"></div>
                </div>
                ${adminPanel}
            </div>
        `;

        document.getElementById('saveSettingsBtn').addEventListener('click', () => this.saveSettings());
        document.getElementById('generateBioBtn').addEventListener('click', () => this.generateBioAI());
        document.getElementById('generatePostBtn').addEventListener('click', () => this.generatePostAI());
    }

    saveSettings() {
        const firstName = document.getElementById('settingsFirstName').value.trim();
        const lastName = document.getElementById('settingsLastName').value.trim();
        const email = document.getElementById('settingsEmail').value.trim();
        const bio = document.getElementById('settingsBio').value.trim();
        const avatarUrl = document.getElementById('settingsAvatarUrl').value.trim();
        const notice = document.getElementById('settingsNotice');

        if (!firstName || !lastName || !email) {
            notice.textContent = 'Nombre, apellido y correo son obligatorios.';
            notice.classList.add('error');
            return;
        }

        const user = dataManager.currentUser;
        user.firstName = firstName;
        user.lastName = lastName;
        user.name = `${firstName} ${lastName}`;
        user.email = email;
        user.username = email.split('@')[0].toLowerCase();
        user.bio = bio;
        user.avatarImage = avatarUrl || null;
        if (avatarUrl) {
            user.avatar = '';
        } else {
            user.avatar = firstName.substring(0, 1).toUpperCase() + lastName.substring(0, 1).toUpperCase();
        }

        dataManager.currentUser = user;
        dataManager.saveToStorage();

        notice.textContent = 'Cambios guardados correctamente.';
        notice.classList.remove('error');
        notice.classList.add('success');
        setTimeout(() => notice.textContent = '', 3000);
        this.renderProfile();
    }

    generateBioAI() {
        const bioField = document.getElementById('settingsBio');
        const user = dataManager.currentUser;
        bioField.value = `Soy ${user.name}, apasionado por compartir experiencias, conectar con personas y disfrutar de la creatividad diaria.`;
    }

    generatePostAI() {
        const prompt = document.getElementById('aiPrompt').value.trim();
        const result = document.getElementById('aiResult');

        if (!prompt) {
            result.textContent = 'Describe tu idea para que la IA genere un texto.';
            return;
        }

        result.innerHTML = `
            <h4>Texto generado:</h4>
            <p>Hoy comparto una nueva publicación sobre <strong>${prompt}</strong> y cómo esto transforma mi día. ¡Sigue mi viaje y descubre ideas frescas cada día!</p>
        `;
    }

    // ===== MESSAGES =====
    renderMessages() {
        const conversations = dataManager.getConversations();
        const conversationsList = document.getElementById('conversationsList');

        if (conversations.length === 0) {
            conversationsList.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-secondary);">Sin conversaciones. Inicia una nueva.</div>';
            return;
        }

        conversationsList.innerHTML = conversations.map(user => `
            <div class="conversation-item" data-user-id="${user.id}">
                <div class="conversation-header">${user.name}${this.getVerifiedBadge(user)}</div>
                <div class="conversation-preview">@${user.username}</div>
            </div>
        `).join('');

        // Add click listeners
        document.querySelectorAll('.conversation-item').forEach(item => {
            item.addEventListener('click', (e) => this.openConversation(parseInt(e.target.closest('.conversation-item').dataset.userId)));
        });
    }

    openConversation(userId) {
        this.selectedConversation = userId;
        const user = dataManager.getUserById(userId);
        const messages = dataManager.getConversationMessages(userId);

        // Update active state
        document.querySelectorAll('.conversation-item').forEach(item => {
            item.classList.toggle('active', parseInt(item.dataset.userId) === userId);
        });

        // Render messages
        const chatArea = document.getElementById('chatArea');
        chatArea.innerHTML = `
            <div class="messages-list">
                ${messages.map(msg => `
                    <div class="message ${msg.senderId === dataManager.currentUser.id ? 'sent' : 'received'}">
                        <div class="message-bubble">${msg.content}</div>
                    </div>
                `).join('')}
            </div>
            <div class="message-input-area">
                <input type="text" id="messageText" placeholder="Escribe un mensaje...">
                <button id="sendMsgBtn" data-user-id="${userId}">Enviar</button>
            </div>
        `;

        // Add send button listener
        document.getElementById('sendMsgBtn').addEventListener('click', () => this.sendQuickMessage(userId));
        document.getElementById('messageText').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendQuickMessage(userId);
        });
    }

    sendQuickMessage(userId) {
        const input = document.getElementById('messageText');
        const content = input.value.trim();

        if (!content) return;

        dataManager.sendMessage(userId, content);
        input.value = '';
        this.openConversation(userId);
    }

    handleRecipientSearch(query) {
        const suggestionsDiv = document.getElementById('recipientSuggestions');
        
        if (!query.trim()) {
            suggestionsDiv.innerHTML = '';
            return;
        }

        const results = dataManager.searchUsers(query);
        suggestionsDiv.innerHTML = results.map(user => `
            <div class="recipient-suggestion" data-user-id="${user.id}">
                ${user.name} (@${user.username})
            </div>
        `).join('');

        document.querySelectorAll('.recipient-suggestion').forEach(item => {
            item.addEventListener('click', (e) => {
                const userId = parseInt(e.target.dataset.userId);
                const user = dataManager.getUserById(userId);
                document.getElementById('messageRecipient').value = `${user.name} (@${user.username})`;
                suggestionsDiv.innerHTML = '';
            });
        });
    }

    sendMessage() {
        const recipientField = document.getElementById('messageRecipient').value;
        const content = document.getElementById('messageContent').value.trim();

        if (!recipientField || !content) {
            alert('Completa todos los campos');
            return;
        }

        // Try to find user
        const username = recipientField.match(/@(\w+)/)?.[1];
        const user = username ? dataManager.getUserByUsername(username) : null;

        if (!user) {
            alert('Usuario no encontrado');
            return;
        }

        dataManager.sendMessage(user.id, content);
        this.closeModal('messageModal');
        alert('Mensaje enviado');
    }

    // ===== MODAL CONTROLS =====
    openModal(modalId) {
        document.getElementById(modalId).classList.add('active');
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove('active');
    }

    // ===== TRENDING =====
    updateTrending() {
        const trending = dataManager.getTrending();
        const trendingList = document.getElementById('trendingList');

        if (trending.length === 0) {
            trendingList.innerHTML = '<p style="color: var(--text-secondary); font-size: 13px;">Sin tendencias</p>';
            return;
        }

        trendingList.innerHTML = trending.map(item => `
            <div class="trending-item">
                <div class="trending-category">Tendencia en SocialHub</div>
                <div class="trending-topic">${item.tag}</div>
                <div class="trending-posts">${item.posts} publicaciones</div>
            </div>
        `).join('');
    }

    searchHashtag(hashtag) {
        alert(`Búsqueda de ${hashtag} - Función disponible pronto`);
    }

    showPostDetail(postId) {
        const post = dataManager.posts.find(p => p.id === postId);
        if (!post) return;

        const comments = dataManager.getComments(postId);
        const user = dataManager.getUserById(post.userId);

        const modal = document.getElementById('postDetailModal');
        const body = document.getElementById('postDetailBody');

        body.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                <div>
                    ${post.image ? `<img src="${post.image}" alt="Post" style="width: 100%; border-radius: 8px;">` : '<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); aspect-ratio: 1; border-radius: 8px;"></div>'}
                </div>
                <div>
                    <div style="display: flex; align-items: center; margin-bottom: 16px;">
                        <div class="avatar" style="width: 40px; height: 40px;">${user.avatar}</div>
                        <div style="margin-left: 12px;">
                            <div style="font-weight: 600;">${user.name}${this.getVerifiedBadge(user)}</div>
                            <div style="font-size: 13px; color: var(--text-secondary);">@${user.username}</div>
                        </div>
                    </div>
                    
                    <div style="padding: 16px; background: var(--bg-secondary); border-radius: 8px; margin-bottom: 16px;">
                        <p>${this.linkifyText(post.content)}</p>
                    </div>
                    
                    <div style="max-height: 300px; overflow-y: auto; margin-bottom: 16px;">
                        ${comments.length === 0 ? '<p style="color: var(--text-secondary); font-size: 13px;">Sin comentarios</p>' : 
                            comments.map(c => `
                                <div style="margin-bottom: 12px; padding: 12px; background: var(--bg-secondary); border-radius: 8px;">
                                    <div style="font-weight: 600; margin-bottom: 4px;">${dataManager.getUserById(c.userId).name}</div>
                                    <div style="font-size: 13px;">${c.content}</div>
                                    <div style="font-size: 11px; color: var(--text-secondary); margin-top: 4px;">${this.getTimeAgo(c.timestamp)}</div>
                                </div>
                            `).join('')
                        }
                    </div>
                    
                    <div class="add-comment">
                        <input type="text" id="newComment" placeholder="Añade un comentario..." style="flex: 1;">
                        <button onclick="app.addCommentToPost(${postId})" style="background-color: var(--primary); color: white; border: none; border-radius: 4px; padding: 8px 16px; cursor: pointer;">Comentar</button>
                    </div>
                </div>
            </div>
        `;

        this.openModal('postDetailModal');
    }

    addCommentToPost(postId) {
        const input = document.getElementById('newComment');
        const content = input.value.trim();

        if (!content) return;

        dataManager.addComment(postId, content);
        input.value = '';
        this.showPostDetail(postId);
    }
}

// Initialize the app
const app = new SocialApp();

// Event delegation for comments in feed
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-add-comment')) {
        const postId = parseInt(e.target.dataset.postId);
        const input = document.querySelector(`.comment-input[data-post-id="${postId}"]`);
        const content = input.value.trim();

        if (!content) return;

        dataManager.addComment(postId, content);
        app.renderFeed();
    }
});

// Event delegation for follow buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-follow')) {
        const userId = parseInt(e.target.dataset.userId);
        if (dataManager.isFollowing(userId)) {
            dataManager.unfollowUser(userId);
            e.target.textContent = 'Seguir';
            e.target.classList.remove('following');
        } else {
            dataManager.followUser(userId);
            e.target.textContent = 'Siguiendo';
            e.target.classList.add('following');
        }
    }
});

// ===== GLOBAL FUNCTIONS FOR AUTH =====
function toggleAuthForm() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authError = document.getElementById('authError');

    loginForm.classList.toggle('active');
    registerForm.classList.toggle('active');
    authError.classList.remove('show');
    authError.textContent = '';

    // Limpiar los campos
    if (loginForm.classList.contains('active')) {
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
    } else {
        document.getElementById('registerFirstName').value = '';
        document.getElementById('registerLastName').value = '';
        document.getElementById('registerEmail').value = '';
        document.getElementById('registerPassword').value = '';
        document.getElementById('registerConfirmPassword').value = '';
    }
}
