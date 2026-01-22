// ===== DARK MODE =====
function setupDarkMode() {
    const toggle = document.getElementById('darkModeToggle');
    const body = document.body;
    const isDark = localStorage.getItem('darkMode') === 'true';
    
    if (isDark) body.classList.add('dark-mode');
    if (toggle) toggle.textContent = isDark ? '☀️' : '🌙';
    
    toggle?.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDarkNow = body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDarkNow);
        toggle.textContent = isDarkNow ? '☀️' : '🌙';
    });
}

// ===== AUTH STATUS =====
function checkAuthStatus() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const authBtns = document.querySelector('.auth-buttons');
    const userMenu = document.querySelector('.user-menu');
    
    if (user) {
        authBtns?.classList.add('hidden');
        userMenu?.classList.remove('hidden');
        if (userMenu) userMenu.innerHTML = `👤 ${user.name}`;
    } else {
        authBtns?.classList.remove('hidden');
        userMenu?.classList.add('hidden');
    }
}

// ===== LOAD RECOMMENDED RECIPES =====
function loadRecommendedRecipes() {
    const grid = document.getElementById('recommendedRecipes');
    if (!grid) return;
    
    const recipes = [
        { id: 1, title: "Nasi Goreng", image: "recipes/nasgor.jpeg", rating: 4.9, time: "15m", difficulty: "Mudah" },
        { id: 2, title: "Rendang", image: "recipes/rendang.jpeg", rating: 4.8, time: "240m", difficulty: "Sulit" },
        { id: 3, title: "Soto Ayam", image: "recipes/sotoayam.jpeg", rating: 4.9, time: "45m", difficulty: "Sedang" },
        { id: 4, title: "Martabak Mini", image: "recipes/martabakmini.jpeg", rating: 4.7, time: "20m", difficulty: "Mudah" }
    ];
    
    grid.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="location.href='recipe-detail.html?id=${recipe.id}'">
            <img src="${recipe.image}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⭐ ${recipe.rating}</span>
                    <span>⏱️ ${recipe.time}</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <button class="btn btn-primary btn-full">Lihat Resep</button>
            </div>
        </div>
    `).join('');
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    setupDarkMode();
    checkAuthStatus();
    if (document.getElementById('recommendedRecipes')) loadRecommendedRecipes();
    
    // Quick search
    document.querySelector('.search-btn')?.addEventListener('click', () => {
        const query = document.getElementById('quickSearch')?.value;
        if (query) location.href = `recipes.html?search=${encodeURIComponent(query)}`;
    });
});