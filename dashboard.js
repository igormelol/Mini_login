document.addEventListener('DOMContentLoaded', () => {
    const dashboardUsernameSpan = document.getElementById
    ('dashboard-username');
    const dashboardEmailSpan = document.getElementById
    ('dashboard-email');
    // Função para obter usuários do localStorage (duplicado de auth.js, pode ser refatorado se em um módulo maior)
    function getUsers() {
        return JSON.parse(localStorage.getItem('users')) || [];
    }
    // Função para obter o token (simulado)
    function getAuthToken() {
        return localStorage.getItem('authToken');
    }
    // Função para verificar se o usuário está logado
    function isAuthenticated() {
        return getAuthToken() !== null;
    }
    // Função para obter o usuário logado com base no token
    function getLoggedInUser() {
        const token = getAuthToken();
        if (!token) return null;
        try {
            // Decodifica o token (username:timestamp)
            const decoded = atob(token);
            const [username] = decoded.split(':');
            
            const users = getUsers();
            return users.find(u => u.username === username);
        } catch (e) {
            console.error("Erro ao decodificar token:", e);
            return null;
        }
    }
    // --- Proteção de Rota ---
    // Se o usuário não estiver autenticado, redireciona para a página de login
    if (!isAuthenticated()) {
        window.location.href = 'index.html';
        return; // Impede que o restante do script seja executado
    }
    // Se estiver autenticado, carrega e exibe os dados do usuário
    const loggedInUser = getLoggedInUser();
    if (loggedInUser) {
        dashboardUsernameSpan.textContent = loggedInUser.username;
        dashboardEmailSpan.textContent = loggedInUser.email;
    } else {
        // Isso pode acontecer se o token for válido mas o usuário não for encontrado (ex: usuário deletado)
        // Neste caso, é melhor forçar o logout
        localStorage.removeItem('authToken');
        window.location.href = 'index.html';
    }
});