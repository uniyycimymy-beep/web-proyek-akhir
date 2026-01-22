// ===== DATA RESEP =====
const detailedRecipes = {
    1: {
        id: 1, title: "Nasi Goreng", image: "recipes/nasgor.jpeg", rating: 4.9,
        time: "15 menit", servings: "2 orang", difficulty: "Mudah",
        category: "indonesian",
        ingredients: ["2 piring nasi putih", "2 butir telur", "100g ayam suwir"],
        steps: ["Panaskan minyak...", "Tumis bumbu...", "Masukkan nasi..."]
    },
    2: {
        id: 2, title: "Rendang", image: "recipes/rendang.jpeg", rating: 4.8,
        time: "240 menit", servings: "6 orang", difficulty: "Sulit",
        category: "indonesian",
        ingredients: ["1 kg daging sapi", "2000 ml santan", "Bumbu halus"],
        steps: ["Tumis bumbu...", "Masukkan daging...", "Masak hingga empuk..."]
    }
    // Data lainnya disederhanakan
};

// ===== GET ALL RECIPES =====
function getAllRecipes() {
    const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
    const allRecipes = { ...detailedRecipes };
    
    // Gabungkan resep user
    Object.values(userRecipes).forEach(recipes => {
        recipes.forEach(recipe => {
            allRecipes[recipe.id] = recipe;
        });
    });
    
    return allRecipes;
}

// ===== LOAD RECIPES TO GRID =====
function loadAllRecipes() {
    const grid = document.getElementById('recipesGrid');
    if (!grid) return;
    
    const recipes = Object.values(getAllRecipes());
    grid.innerHTML = recipes.map(recipe => `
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

// ===== LOAD RECIPE DETAIL =====
function loadRecipeDetail() {
    const params = new URLSearchParams(location.search);
    const recipeId = parseInt(params.get('id'));
    const recipe = getAllRecipes()[recipeId];
    
    if (!recipe) {
        location.href = 'recipes.html';
        return;
    }
    
    // Update halaman
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('recipeImage').src = recipe.image;
    document.getElementById('recipeRating').textContent = recipe.rating;
    document.getElementById('recipeTime').textContent = recipe.time;
    document.getElementById('recipeServings').textContent = recipe.servings;
    document.getElementById('recipeDifficulty').textContent = recipe.difficulty;
    
    // Ingredients
    document.getElementById('ingredientsList').innerHTML = 
        recipe.ingredients.map(ing => `<li>${ing}</li>`).join('');
    
    // Steps
    document.getElementById('stepsList').innerHTML = 
        recipe.steps.map((step, i) => `<li><strong>Langkah ${i+1}:</strong> ${step}</li>`).join('');
    
    // Setup save button
    setupSaveButton(recipeId);
}

// ===== SAVE RECIPE =====
function setupSaveButton(recipeId) {
    const btn = document.getElementById('saveRecipe');
    if (!btn) return;
    
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
        btn.onclick = () => {
            alert('Silakan login dulu!');
            location.href = 'auth.html?type=login';
        };
        return;
    }
    
    const saved = JSON.parse(localStorage.getItem('savedRecipes')) || {};
    const userSaved = saved[user.id] || [];
    const isSaved = userSaved.includes(recipeId);
    
    if (isSaved) {
        btn.innerHTML = '✅ Tersimpan';
        btn.classList.add('btn-secondary');
        btn.classList.remove('btn-primary');
    }
    
    btn.onclick = () => toggleSaveRecipe(recipeId);
}

function toggleSaveRecipe(recipeId) {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) return;
    
    const saved = JSON.parse(localStorage.getItem('savedRecipes')) || {};
    const userSaved = saved[user.id] || [];
    
    const index = userSaved.indexOf(recipeId);
    if (index > -1) {
        userSaved.splice(index, 1);
        alert('Resep dihapus dari favorit');
    } else {
        userSaved.push(recipeId);
        alert('Resep disimpan ke favorit');
    }
    
    saved[user.id] = userSaved;
    localStorage.setItem('savedRecipes', JSON.stringify(saved));
    setupSaveButton(recipeId);
}

// ===== ADD RECIPE =====
function handleAddRecipeForm() {
    const form = document.getElementById('addRecipeForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const user = JSON.parse(localStorage.getItem('currentUser'));
        if (!user) {
            alert('Silakan login dulu!');
            location.href = 'auth.html?type=login';
            return;
        }
        
        // Get values
        const name = document.getElementById('recipeName').value;
        const category = document.getElementById('recipeCategory').value;
        const time = document.getElementById('recipeTime').value;
        const servings = document.getElementById('recipeServings').value;
        const difficulty = document.getElementById('recipeDifficulty').value;
        const steps = document.getElementById('recipeSteps').value;
        
        // Get ingredients
        const ingredients = Array.from(document.querySelectorAll('.ingredient-input'))
            .map(input => input.value.trim())
            .filter(v => v);
        
        // Validation
        if (!name || !category || !time || !servings || !difficulty) {
            alert('Harap isi semua field wajib!');
            return;
        }
        
        // Create recipe
        const newRecipe = {
            id: Date.now(),
            title: name,
            image: "images/default-recipe.jpg",
            rating: 4.5,
            time: time + " menit",
            servings: servings + " orang",
            difficulty: difficulty,
            category: category,
            ingredients: ingredients,
            steps: steps.split('\n').filter(s => s.trim()),
            author: user.name,
            authorId: user.id,
            createdAt: new Date().toISOString(),
            likes: 0
        };
        
        // Save to localStorage
        const userRecipes = JSON.parse(localStorage.getItem('userRecipes')) || {};
        if (!userRecipes[user.id]) userRecipes[user.id] = [];
        userRecipes[user.id].push(newRecipe);
        localStorage.setItem('userRecipes', JSON.stringify(userRecipes));
        
        alert('Resep berhasil ditambahkan!');
        location.href = 'profile.html';
    });
}

// ===== INGREDIENTS MANAGEMENT =====
function addIngredient() {
    const container = document.getElementById('ingredientsContainer');
    const item = document.createElement('div');
    item.className = 'ingredient-item';
    item.innerHTML = `
        <input type="text" class="form-input ingredient-input" placeholder="Contoh: 200g tepung terigu" required>
        <button type="button" class="btn btn-outline remove-ingredient" onclick="removeIngredient(this)">✕</button>
    `;
    container.appendChild(item);
}

function removeIngredient(btn) {
    if (document.querySelectorAll('.ingredient-item').length > 1) {
        btn.parentElement.remove();
    }
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('recipesGrid')) loadAllRecipes();
    if (document.getElementById('recipeTitle')) loadRecipeDetail();
    if (document.getElementById('addRecipeForm')) {
        handleAddRecipeForm();
        if (!document.querySelector('.ingredient-item')) addIngredient();
    }
    
    // Setup filters
    document.getElementById('categoryFilter')?.addEventListener('change', filterRecipes);
    document.getElementById('recipeSearch')?.addEventListener('input', filterRecipes);
});

function filterRecipes() {
    const category = document.getElementById('categoryFilter')?.value;
    const search = document.getElementById('recipeSearch')?.value.toLowerCase();
    const allRecipes = Object.values(getAllRecipes());
    
    const filtered = allRecipes.filter(recipe => {
        if (category && recipe.category !== category) return false;
        if (search && !recipe.title.toLowerCase().includes(search)) return false;
        return true;
    });
    
    const grid = document.getElementById('recipesGrid');
    if (grid) {
        grid.innerHTML = filtered.map(recipe => `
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
}