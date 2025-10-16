const Auth = {
    isAuthenticated: localStorage.getItem('isAuthenticated') === 'true',
    userEmail: localStorage.getItem('userEmail') || '',

    login: function(email) {
        this.isAuthenticated = true;
        this.userEmail = email;
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('userEmail', email);
        window.location.href = 'index.html';
    },

    logout: function() {
        this.isAuthenticated = false;
        this.userEmail = '';
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userEmail');
        window.location.href = 'index.html';
    },

    checkAuth: function() {
        const protectedPages = ['subject.html', 'profile.html'];
        const currentPage = window.location.pathname.split('/').pop();
        
        if (protectedPages.includes(currentPage) && !this.isAuthenticated) {
            window.location.href = 'login.html';
        }
    }
};

document.addEventListener('DOMContentLoaded', function() {
    Auth.checkAuth();
    
    // Update UI based on auth state
    const authLink = document.getElementById('auth-link');
    const authText = document.getElementById('auth-text');
    const profileItem = document.getElementById('profile-item');
    
    if (Auth.isAuthenticated) {
        if (authText) authText.textContent = 'Logout';
        if (authLink) {
            authLink.href = '#';
            authLink.onclick = function(e) {
                e.preventDefault();
                Auth.logout();
            };
        }
        if (profileItem) profileItem.classList.remove('hidden');
    } else {
        if (authText) authText.textContent = 'Login';
        if (authLink) {
            authLink.href = 'login.html';
            authLink.onclick = null;
        }
        if (profileItem) profileItem.classList.add('hidden');
    }
});