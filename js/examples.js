/**
 * EJEMPLOS DE EXTENSIÓN - Cómo mejorar SocialHub
 * Este archivo contiene ejemplos de cómo agregar nuevas funcionalidades
 */

// ===== EJEMPLO 1: AÑADIR NOTIFICACIONES =====
class NotificationSystem {
    constructor() {
        this.notifications = [];
    }

    addNotification(type, message, userId) {
        const notification = {
            id: Date.now(),
            type, // 'like', 'comment', 'follow', 'message'
            message,
            userId,
            timestamp: new Date(),
            read: false
        };
        this.notifications.push(notification);
        this.showNotification(message);
    }

    showNotification(message) {
        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary);
            color: white;
            padding: 16px;
            border-radius: 8px;
            box-shadow: var(--shadow-lg);
            animation: slideIn 0.3s ease;
            z-index: 2000;
        `;
        notif.textContent = message;
        document.body.appendChild(notif);
        
        setTimeout(() => notif.remove(), 3000);
    }
}

// Uso:
// const notificationSystem = new NotificationSystem();
// notificationSystem.addNotification('like', 'A María le gustó tu publicación', 2);

// ===== EJEMPLO 2: SISTEMA DE FILTROS =====
class FilterSystem {
    static getPostsByHashtag(hashtag) {
        return dataManager.posts.filter(post => 
            post.content.toLowerCase().includes(hashtag.toLowerCase())
        );
    }

    static getPostsByDateRange(startDate, endDate) {
        return dataManager.posts.filter(post => 
            post.timestamp >= startDate && post.timestamp <= endDate
        );
    }

    static getPostsByEngagement(minLikes, minComments) {
        return dataManager.posts.filter(post => 
            post.likes >= minLikes && post.comments >= minComments
        );
    }

    static getPostsOrderedByPopularity() {
        return [...dataManager.posts].sort((a, b) => 
            (b.likes + b.comments) - (a.likes + a.comments)
        );
    }
}

// Uso:
// const travelPosts = FilterSystem.getPostsByHashtag('#viajes');
// const popularPosts = FilterSystem.getPostsOrderedByPopularity();

// ===== EJEMPLO 3: SISTEMA DE RECOMENDACIONES =====
class RecommendationEngine {
    static suggestUsersToFollow() {
        const notFollowing = dataManager.users.filter(user => 
            !dataManager.isFollowing(user.id)
        );
        
        // Ordenar por número de seguidores
        return notFollowing.sort((a, b) => b.followers - a.followers).slice(0, 5);
    }

    static suggestPostsBasedOnFollows() {
        const followingIds = dataManager.getFollowing(dataManager.currentUser.id).map(f => f.followingId);
        
        // Obtener posts de usuarios que sigues, ordenados por engagement
        return dataManager.posts
            .filter(p => followingIds.includes(p.userId))
            .sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments));
    }

    static suggestPostsBasedOnHashtags(hashtag) {
        return dataManager.posts
            .filter(p => p.content.includes(hashtag))
            .sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments));
    }
}

// Uso:
// const suggestedUsers = RecommendationEngine.suggestUsersToFollow();
// const suggestedPosts = RecommendationEngine.suggestPostsBasedOnFollows();

// ===== EJEMPLO 4: ESTADÍSTICAS Y ANÁLISIS =====
class AnalyticsEngine {
    static getUserStats(userId) {
        const user = dataManager.getUserById(userId);
        const userPosts = dataManager.posts.filter(p => p.userId === userId);
        const totalLikes = userPosts.reduce((sum, p) => sum + p.likes, 0);
        const totalComments = userPosts.reduce((sum, p) => sum + p.comments, 0);

        return {
            postsCount: userPosts.length,
            followers: user.followers,
            following: user.following,
            totalLikes,
            totalComments,
            averageLikesPerPost: userPosts.length > 0 ? totalLikes / userPosts.length : 0,
            engagementRate: userPosts.length > 0 ? (totalLikes + totalComments) / userPosts.length : 0
        };
    }

    static getEngagementTrend(userId, days = 7) {
        const userPosts = dataManager.posts.filter(p => p.userId === userId);
        const now = new Date();
        const trend = [];

        for (let i = 0; i < days; i++) {
            const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
            const dayPosts = userPosts.filter(p => 
                p.timestamp.toDateString() === date.toDateString()
            );
            const engagement = dayPosts.reduce((sum, p) => sum + p.likes + p.comments, 0);
            trend.push({ date, engagement });
        }

        return trend.reverse();
    }

    static getMostPopularPost(userId) {
        const userPosts = dataManager.posts.filter(p => p.userId === userId);
        return userPosts.reduce((prev, current) => 
            (prev.likes + prev.comments) > (current.likes + current.comments) ? prev : current
        );
    }
}

// Uso:
// const stats = AnalyticsEngine.getUserStats(1);
// console.log(stats); // { postsCount: 5, followers: 1250, ... }
// const trend = AnalyticsEngine.getEngagementTrend(1);
// const mostPopular = AnalyticsEngine.getMostPopularPost(1);

// ===== EJEMPLO 5: EDITOR DE POSTS AVANZADO =====
class AdvancedPostEditor {
    static addMentions(postText, usernames) {
        return usernames.reduce((text, username) => {
            return text.replace(new RegExp(`@${username}`, 'g'), `<a href="#" onclick="app.goToProfile('${username}')" style="color: var(--primary);">@${username}</a>`);
        }, postText);
    }

    static addHashtagLinks(postText) {
        return postText.replace(/#(\w+)/g, '<a href="#" onclick="app.searchHashtag(\'#$1\')" style="color: var(--primary);">#$1</a>');
    }

    static getPostStats(postText) {
        return {
            characterCount: postText.length,
            wordCount: postText.split(/\s+/).filter(w => w.length > 0).length,
            hashtagCount: (postText.match(/#\w+/g) || []).length,
            mentionCount: (postText.match(/@\w+/g) || []).length,
            urlCount: (postText.match(/https?:\/\/\S+/g) || []).length
        };
    }

    static suggestPostTime(dayOfWeek) {
        const bestTimes = {
            0: '10:00 AM', // Domingo
            1: '3:00 PM',  // Lunes
            2: '3:00 PM',  // Martes
            3: '3:00 PM',  // Miércoles
            4: '3:00 PM',  // Jueves
            5: '12:00 PM', // Viernes
            6: '10:00 AM'  // Sábado
        };
        return bestTimes[dayOfWeek];
    }
}

// Uso:
// const postContent = "Hola @juan, mira este #viaje increíble";
// const stats = AdvancedPostEditor.getPostStats(postContent);
// console.log(stats); // { characterCount: 45, wordCount: 8, hashtagCount: 1, ... }

// ===== EJEMPLO 6: MODO OSCURO =====
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.applyTheme();
    }

    toggleTheme() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        this.applyTheme();
        localStorage.setItem('theme', this.theme);
    }

    applyTheme() {
        const root = document.documentElement;

        if (this.theme === 'dark') {
            root.style.setProperty('--bg-primary', '#121212');
            root.style.setProperty('--bg-secondary', '#1e1e1e');
            root.style.setProperty('--text-primary', '#ffffff');
            root.style.setProperty('--text-secondary', '#b0b0b0');
            root.style.setProperty('--border', '#333333');
        } else {
            root.style.setProperty('--bg-primary', '#ffffff');
            root.style.setProperty('--bg-secondary', '#fafafa');
            root.style.setProperty('--text-primary', '#262626');
            root.style.setProperty('--text-secondary', '#65676b');
            root.style.setProperty('--border', '#e5e5e5');
        }
    }
}

// Uso:
// const themeManager = new ThemeManager();
// themeManager.toggleTheme(); // Cambiar entre claro/oscuro

// ===== EJEMPLO 7: BÚSQUEDA AVANZADA =====
class AdvancedSearch {
    static searchWithFilters(query, options = {}) {
        let results = [];

        if (options.searchIn === 'posts' || !options.searchIn) {
            results = dataManager.posts.filter(post => 
                post.content.toLowerCase().includes(query.toLowerCase())
            );

            if (options.minLikes) {
                results = results.filter(p => p.likes >= options.minLikes);
            }

            if (options.minComments) {
                results = results.filter(p => p.comments >= options.minComments);
            }

            if (options.dateFrom) {
                results = results.filter(p => p.timestamp >= options.dateFrom);
            }
        }

        if (options.searchIn === 'users' || !options.searchIn) {
            const userResults = dataManager.searchUsers(query);
            results = [...results, ...userResults];
        }

        return results;
    }
}

// Uso:
// const results = AdvancedSearch.searchWithFilters('viajes', {
//     searchIn: 'posts',
//     minLikes: 50,
//     minComments: 10
// });

// ===== EJEMPLO 8: EXPORTAR/IMPORTAR DATOS =====
class DataPortability {
    static exportUserData(userId) {
        const user = dataManager.getUserById(userId);
        const userPosts = dataManager.posts.filter(p => p.userId === userId);
        const userComments = dataManager.comments.filter(c => c.userId === userId);
        const userMessages = dataManager.messages.filter(m => 
            m.senderId === userId || m.recipientId === userId
        );

        const userData = {
            user,
            posts: userPosts,
            comments: userComments,
            messages: userMessages,
            exportDate: new Date()
        };

        const dataStr = JSON.stringify(userData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `socialhub-data-${userId}.json`;
        link.click();
    }

    static importUserData(jsonFile) {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedData = JSON.parse(event.target.result);
                // Aquí importarías los datos a la app
                console.log('Datos importados:', importedData);
                alert('Datos importados exitosamente');
            } catch (error) {
                alert('Error al importar datos');
            }
        };
        reader.readAsText(jsonFile);
    }
}

// Uso:
// DataPortability.exportUserData(0); // Descargar todos los datos del usuario
// DataPortability.importUserData(fileInput.files[0]); // Importar datos

console.log('📚 Ejemplos de extensión cargados. Puedes usarlos en tu consola del navegador.');
