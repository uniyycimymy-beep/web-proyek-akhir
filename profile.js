// ===== CHECK AUTH =====
function checkProfileAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const loginReq = document.getElementById('loginRequired');
    const profileContent = document.getElementById('profileContent');
    
    if (!user) {
        loginReq?.classList.remove('hidden');
        profileContent?.classList.add('hidden');
    } else {
        loginReq?.classList.add('hidden');
        profileContent?.classList.remove('hidden');
        loadProfileData(user);
        loadUserRecipes(user.id);
        loadSavedRecipes(user.id);
    }
}

// ===== LOAD PROFILE DATA =====
function loadProfileData(user) {
    document.getElementById('profileName')?.textContent = user.name;
    document.getElementById('profileEmail')?.textContent = user.email;
    
    const joinDate = new Date(user.joinDate || new Date()).toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long'
    });
    document.getElementById('joinDate')?.textContent = joinDate;
}

// ===== LOAD USER RECIPES =====
function loadUserRecipes(userId) {
    const grid = document.getElementById('userRecipesGrid');
    const noRecipes = document.getElementById('noUserRecipes');
    if (!grid || !noRecipes) return;
    
    const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
    const recipes = userRecipes[userId] || [];
    
    if (recipes.length === 0) {
        grid.classList.add('hidden');
        noRecipes.classList.remove('hidden');
    } else {
        grid.classList.remove('hidden');
        noRecipes.classList.add('hidden');
        displayRecipes(grid, recipes);
    }
}

// ===== LOAD SAVED RECIPES =====
function loadSavedRecipes(userId) {
    const grid = document.getElementById('profileSavedRecipesGrid');
    const noSaved = document.getElementById('noProfileSavedRecipes');
    if (!grid || !noSaved) return;
    
    const saved = JSON.parse(localStorage.getItem('savedRecipes')) || {};
    const savedIds = saved[userId] || [];
    const allRecipes = getAllRecipes();
    const savedRecipes = savedIds.map(id => allRecipes[id]).filter(r => r);
    
    if (savedRecipes.length === 0) {
        grid.classList.add('hidden');
        noSaved.classList.remove('hidden');
    } else {
        grid.classList.remove('hidden');
        noSaved.classList.add('hidden');
        displayRecipes(grid, savedRecipes);
    }
}

// ===== DISPLAY RECIPES =====
function displayRecipes(container, recipes) {
    container.innerHTML = recipes.map(recipe => `
        <div class="recipe-card" onclick="location.href='recipe-detail.html?id=${recipe.id}'">
            <img src="${recipe.image || 'images/default-recipe.jpg'}" alt="${recipe.title}" class="recipe-image">
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <div class="recipe-meta">
                    <span>⭐ ${recipe.rating || 4.5}</span>
                    <span>⏱️ ${recipe.time}</span>
                    <span>${recipe.difficulty}</span>
                </div>
                <button class="btn btn-primary btn-full">Lihat Resep</button>
            </div>
        </div>
    `).join('');
}

// ===== GET ALL RECIPES (from recipes.js) =====
function getAllRecipes() {
    const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
    const detailedRecipes = {}; // Assume this is defined in recipes.js
    const allRecipes = { ...detailedRecipes };
    
    Object.values(userRecipes).forEach(recipes => {
        recipes.forEach(recipe => {
            allRecipes[recipe.id] = recipe;
        });
    });
    
    return allRecipes;
}

// ===== PROFILE ACTIONS =====
function editProfile() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;
    
    const newName = prompt('Nama baru:', user.name);
    if (newName && newName.trim()) {
        user.name = newName.trim();
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        // Update in users array
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const index = users.findIndex(u => u.id === user.id);
        if (index > -1) {
            users[index].name = newName.trim();
            localStorage.setItem('users', JSON.stringify(users));
        }
        
        // Update UI
        document.getElementById('profileName').textContent = newName.trim();
        alert('Profil diperbarui!');
    }
}

function changePassword() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;
    
    const current = prompt('Password saat ini:');
    if (current !== user.password) {
        alert('Password salah!');
        return;
    }
    
    const newPass = prompt('Password baru:');
    const confirm = prompt('Konfirmasi password:');
    
    if (newPass !== confirm) {
        alert('Password tidak cocok!');
        return;
    }
    
    user.password = newPass;
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const index = users.findIndex(u => u.id === user.id);
    if (index > -1) {
        users[index].password = newPass;
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    alert('Password berhasil diubah!');
}

// ===== LOGOUT =====
function logout() {
    if (confirm('Yakin ingin keluar?')) {
        localStorage.removeItem('currentUser');
        alert('Berhasil keluar.');
        location.href = 'index.html';
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    checkProfileAuth();
});