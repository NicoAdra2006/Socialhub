// Base de datos inicial de usuarios para SocialHub
// Las contraseñas se guardan como texto plano aquí solo para inicializar la base de datos,
// pero se convierten a hash al guardarse en el sistema de autenticación.
window.initialUserDatabase = [
    {
        id: 'demo-1',
        firstName: 'Demo',
        lastName: 'User',
        email: 'demo@example.com',
        password: '123456',
        createdAt: '2026-06-22T00:00:00Z'
    },
    {
        id: 'user-1',
        firstName: 'Nico',
        lastName: 'Martín',
        email: 'nico@example.com',
        password: 'admin123',
        createdAt: '2026-06-22T00:00:00Z',
        role: 'admin',
        isAdmin: true
    }
];

window.loadInitialUserDatabase = function() {
    return window.initialUserDatabase || [];
};
