// Complete High-Fidelity Recipe Database with Times, Servings, and Style Tags
const recipes = [
    { name: "Perfect Scrambled Eggs", time: "5m", servings: "1-2", tags: ["Breakfast", "High Protein"], requiredIngredients: ["Eggs", "Butter"], steps: ["Whisk eggs in bowl with salt.", "Melt butter over medium-low heat in a pan.", "Pour eggs in, stirring slowly with a spatula until soft curds form."] },
    { name: "Classic French Omelette", time: "8m", servings: "1", tags: ["Quick", "Healthy"], requiredIngredients: ["Eggs", "Tomatoes", "Onions", "Butter"], steps: ["Whisk eggs smoothly.", "Sauté diced onions and tomatoes in butter until soft.", "Pour in eggs, cook until edge forms, fold cleanly."] },
    { name: "Pan-Seared Garlic Chicken Breasts", time: "20m", servings: "2", tags: ["Dinner", "Keto Friendly"], requiredIngredients: ["Chicken", "Garlic", "Butter", "Olive Oil"], steps: ["Pat chicken breasts dry, slice lengthways into cutlets.", "Heat olive oil and butter together over medium-high heat.", "Cook chicken for 5 minutes per side, basting with minced garlic."] },
    { name: "Gourmet Garlic Olive Oil Pasta", time: "15m", servings: "2", tags: ["Vegan Base", "Budget Friendly"], requiredIngredients: ["Pasta", "Garlic", "Olive Oil"], steps: ["Boil pasta in salted water until al dente.", "Sauté thin garlic slices in cold olive oil over low heat until pale yellow.", "Toss pasta directly into oil with 3 tablespoons pasta water."] },
    { name: "Bacon & Egg Fried Rice", time: "15m", servings: "2-3", tags: ["Comfort Food"], requiredIngredients: ["Rice", "Eggs", "Bacon", "Onions", "Soy Sauce"], steps: ["Crisp bacon in a skillet, remove and leave fat.", "Sauté onions in bacon grease, add cold rice and soy sauce.", "Push rice aside, scramble eggs directly in pan, mix all together with bacon."] },
    { name: "Garlic Butter Glazed Tofu Cubes", time: "12m", servings: "2", tags: ["Vegetarian", "High Protein"], requiredIngredients: ["Tofu", "Garlic", "Butter", "Soy Sauce"], steps: ["Cube pressed firm tofu squares.", "Fry in butter until all faces are crisp and tan.", "Drop minced garlic and splash soy sauce, cook until reduced to shiny glaze."] },
    { name: "Garlic Honey Glazed Shrimp Skillet", time: "10m", servings: "2", tags: ["Pescatarian", "Gourmet"], requiredIngredients: ["Shrimp", "Garlic", "Honey", "Soy Sauce", "Olive Oil"], steps: ["Sauté shrimp in hot olive oil for 1 minute per side.", "Pour in blend of honey, soy sauce, and minced garlic.", "Simmer quickly until shrimp turns pink and sauce is bubble-thick."] },
    { name: "Classic Skillet French Toast", time: "10m", servings: "2", tags: ["Sweet Breakfast"], requiredIngredients: ["Bread", "Eggs", "Milk", "Butter", "Honey"], steps: ["Whisk eggs, milk, and honey in shallow plate.", "Dunk bread slices to coat completely on both surfaces.", "Sear in melted skillet butter until golden brown on both sides."] },
    { name: "Quick Beef & Broccoli Stir Fry", time: "15m", servings: "2", tags: ["High Protein", "Main Dish"], requiredIngredients: ["Beef", "Broccoli", "Garlic", "Soy Sauce", "Olive Oil"], steps: ["Flash fry thin steak strips and garlic in oil, remove.", "Toss broccoli into pan with splash of water, steam covered 2 minutes.", "Return beef with soy sauce, flash stir-fry on high heat."] },
    { name: "Spicy Sautéed Spinach Tofu Skillet", time: "10m", servings: "1-2", tags: ["Low Carb", "Vegetarian"], requiredIngredients: ["Tofu", "Spinach", "Garlic", "Hot Sauce", "Olive Oil"], steps: ["Fry tofu blocks in olive oil until golden.", "Throw minced garlic and fresh spinach leaves into skillet.", "Cook until leaves wilt down completely, douse in hot sauce."] },
    { name: "Rustic Marinara Pasta Bowl", time: "20m", servings: "2", tags: ["Classic Italian"], requiredIngredients: ["Pasta", "Tomatoes", "Onions", "Garlic", "Olive Oil"], steps: ["Boil and drain pasta frames.", "Sauté onions and garlic in olive oil, toss crushed tomatoes.", "Simmer sauce down for 10 minutes, combine with hot pasta."] },
    { name: "Crispy Loaded Bacon Potatoes", time: "25m", servings: "2-4", tags: ["Side Dish", "Loaded"], requiredIngredients: ["Potatoes", "Bacon", "Cheese", "Olive Oil"], steps: ["Chop potatoes into cubes, toss in olive oil, pan-fry until tender-crisp.", "Cook bacon until crunchy, chop up.", "Top hot potatoes with bacon bits and cheese, melt under pan cover."] },
    { name: "Cheesy Bacon Omelette Breakfast", time: "8m", servings: "1", tags: ["Keto", "High Protein"], requiredIngredients: ["Eggs", "Bacon", "Cheese", "Butter"], steps: ["Fry bacon strip crisp, chop.", "Pour beaten eggs into buttered hot pan.", "Top with chopped bacon and cheese, fold smoothly when eggs set."] },
    { name: "Simple Morning Honey Oats", time: "7m", servings: "1", tags: ["Hearty Healthy"], requiredIngredients: ["Oats", "Milk", "Honey"], steps: ["Boil oats and milk in sauce pot while stirring.", "Reduce to low simmer until creamy thickness is hit.", "Pour out into breakfast bowl, swirl with rich honey."] },
    { name: "Sheet Pan Chicken & Bell Peppers", time: "25m", servings: "3", tags: ["Meal Prep Friendly"], requiredIngredients: ["Chicken", "Bell Peppers", "Onions", "Olive Oil"], steps: ["Slice chicken, peppers, and onions into strips.", "Toss dynamically with olive oil and salt layout.", "Pan fry on high heat until chicken is scorched and internal temp is safe."] },
    { name: "Quick Skillet Garlic Toast Platter", time: "5m", servings: "2", tags: ["Snack", "Fast"], requiredIngredients: ["Bread", "Garlic", "Butter"], steps: ["Blend mashed raw garlic into softened table butter.", "Slather coating heavily on surfaces of bread.", "Toast on warm skillet surface until gold crust develops."] },
    { name: "Crispy Beef Quesadillas", time: "12m", servings: "2", tags: ["Mexican Style"], requiredIngredients: ["Beef", "Tortillas", "Cheese", "Onions"], steps: ["Sauté ground or chopped beef with onions until cooked completely.", "Place beef and cheese onto half of a tortilla, fold over.", "Toast folded wrap in dry pan until cheese melts and shell is crisp."] },
    { name: "Creamy Garlic Mushroom Pasta", time: "18m", servings: "2", tags: ["Rich & Creamy"], requiredIngredients: ["Pasta", "Mushrooms", "Garlic", "Cream", "Butter"], steps: ["Cook pasta.", "Sauté mushrooms and garlic in butter until deep brown.", "Pour cream in, reduce by half, toss pasta into sauce."] },
    { name: "Simple Chicken & Rice Soup", time: "30m", servings: "4", tags: ["Warm Comfort"], requiredIngredients: ["Chicken", "Rice", "Onions", "Garlic"], steps: ["Sauté onions and garlic in deep pot.", "Add chopped chicken and fill with water, bring to boil until chicken is done.", "Stir in rice, cook until grains are fully swollen and soft."] },
    { name: "Fiesta Shrimp Tortilla Wraps", time: "12m", servings: "2", tags: ["Spicy Seafood"], requiredIngredients: ["Shrimp", "Tortillas", "Bell Peppers", "Hot Sauce"], steps: ["Sauté shrimp and sliced peppers until fully cooked.", "Warm tortillas in flat pan.", "Assemble items inside shell, wrap tightly, top with hot sauce."] }
];

// App Global State
let currentFilter = 'all';
let favorites = JSON.parse(localStorage.getItem('fridge_favorites')) || [];

// DOM Element cache
const findRecipesBtn = document.getElementById('find-recipes-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDisplay = document.getElementById('results-display');
const themeToggle = document.getElementById('theme-toggle');
const searchInput = document.getElementById('ingredient-search');
const countBadge = document.getElementById('count-badge');
const checkboxes = document.querySelectorAll('.chip input[type="checkbox"]');
const filterTabs = document.querySelectorAll('.tab-btn');
const toastContainer = document.getElementById('toast-container');

// --- Custom Toast Notification ---
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>📋</span> ${message}`;
    toastContainer.appendChild(toast);
    
    // Remove from DOM after animation completes (3s total duration)
    setTimeout(() => {
        if(toastContainer.contains(toast)) {
            toast.remove();
        }
    }, 3000);
}

// --- Text Search Filter Engine ---
function filterIngredientsOnTyping() {
    const query = searchInput.value.toLowerCase().trim();
    
    document.querySelectorAll('.category-card').forEach(card => {
        let visibleInCard = 0;
        const chips = card.querySelectorAll('.chip');
        
        chips.forEach(chip => {
            const name = chip.textContent.toLowerCase();
            if (name.includes(query)) {
                chip.style.display = 'inline-block';
                visibleInCard++;
            } else {
                chip.style.display = 'none';
            }
        });
        
        card.style.display = (visibleInCard === 0 && query !== '') ? 'none' : 'block';
    });
}

// --- Selections Counter ---
function updateBadgeCounter() {
    const checkedCount = document.querySelectorAll('.chip input[type="checkbox"]:checked').length;
    countBadge.textContent = checkedCount;
}

// --- Recipe Generation Core Logic Matrix ---
function executeRecipeGeneration() {
    const checkedBoxes = document.querySelectorAll('.chip input[type="checkbox"]:checked');
    const owned = Array.from(checkedBoxes).map(b => b.value);

    resultsDisplay.innerHTML = '';

    if (owned.length === 0 && currentFilter !== 'favorites') {
        resultsDisplay.innerHTML = `
            <div class="no-match">
                <span class="big-icon">💡</span> Select some items on the ingredient panel to begin!
            </div>`;
        return;
    }

    let evaluationPool = recipes.map(recipe => {
        const missing = recipe.requiredIngredients.filter(ing => !owned.includes(ing));
        return { ...recipe, missingIngredients: missing, isStrict: missing.length === 0 };
    });

    if (currentFilter === 'strict') {
        evaluationPool = evaluationPool.filter(r => r.isStrict);
    } else if (currentFilter === 'missing1') {
        evaluationPool = evaluationPool.filter(r => r.missingIngredients.length === 1);
    } else if (currentFilter === 'favorites') {
        evaluationPool = evaluationPool.filter(r => favorites.includes(r.name));
    } else {
        evaluationPool = evaluationPool.filter(r => r.isStrict || r.missingIngredients.length <= 2);
    }

    if (evaluationPool.length === 0) {
        resultsDisplay.innerHTML = `
            <div class="no-match">
                <span class="big-icon">🛒</span> No recipes fit this filtering criteria. Try toggling other checkmarks!
            </div>`;
        return;
    }

    // Render Cards Dashboard
    evaluationPool.forEach(recipe => {
        const isFav = favorites.includes(recipe.name);
        const card = document.createElement('div');
        card.className = 'recipe-card';
        
        const tagsHTML = recipe.requiredIngredients.map(ing => {
            const isMissing = recipe.missingIngredients.includes(ing);
            return `<span class="tag-item ${isMissing ? 'missing' : ''}">${ing}${isMissing ? ' (Need)' : ''}</span>`;
        }).join('');

        const stepsHTML = recipe.steps.map(step => `<li>${step}</li>`).join('');
        const statusBadge = recipe.isStrict 
            ? `<span class="match-status-badge status-strict">✓ Ready to Cook</span>` 
            : `<span class="match-status-badge status-missing">⚠ Missing ${recipe.missingIngredients.length} item(s)</span>`;

        const styleBadgesHTML = recipe.tags.map(t => `<span class="meta-pill">${t}</span>`).join('');

        card.innerHTML = `
            <div class="card-top-row">
                <h4>${recipe.name}</h4>
                <button class="fav-btn" onclick="toggleFavorite('${recipe.name}')" aria-label="${isFav ? 'Remove from favorites' : 'Add to favorites'}">${isFav ? '❤️' : '🖤'}</button>
            </div>
            <div class="recipe-meta-row">
                <span>⏱ ${recipe.time}</span>
                <span>👥 ${recipe.servings} Servings</span>
                ${styleBadgesHTML}
            </div>
            <div style="margin-bottom:12px;">${statusBadge}</div>
            <div class="tag-cloud">${tagsHTML}</div>
            <ol>${stepsHTML}</ol>
            <div class="card-actions">
                <button class="utility-btn" onclick="copyRecipeToClipboard('${recipe.name}')">📋 Copy Recipe</button>
            </div>
        `;
        resultsDisplay.appendChild(card);
    });
}

// --- Clipboard Utility ---
window.copyRecipeToClipboard = function(recipeName) {
    const target = recipes.find(r => r.name === recipeName);
    if(!target) return;
    const text = `Recipe: ${target.name}\nTime: ${target.time} | Servings: ${target.servings}\nIngredients: ${target.requiredIngredients.join(', ')}\nSteps:\n${target.steps.map((s,i)=> `${i+1}. ${s}`).join('\n')}`;
    
    navigator.clipboard.writeText(text).then(() => {
        showToast(`"${recipeName}" copied!`);
    }).catch(() => {
        showToast('Failed to copy text safely.');
    });
};

// --- Favorites Toggler ---
window.toggleFavorite = function(name) {
    if (favorites.includes(name)) {
        favorites = favorites.filter(f => f !== name);
    } else {
        favorites.push(name);
    }
    localStorage.setItem('fridge_favorites', JSON.stringify(favorites));
    executeRecipeGeneration();
};

// --- Filter Controls Routing ---
filterTabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        filterTabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.getAttribute('data-filter');
        executeRecipeGeneration();
    });
});

// --- Dark/Light Mode Theme Core System ---
function initTheme() {
    const saved = localStorage.getItem('whats_fridge_theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.textContent = '🌙';
    }
}

themeToggle.addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'light' : 'dark');
    themeToggle.textContent = dark ? '🌙' : '☀️';
    localStorage.setItem('whats_fridge_theme', dark ? 'light' : 'dark');
});

// --- Global Action Triggers ---
clearBtn.addEventListener('click', () => {
    // Uncheck boxes
    checkboxes.forEach(b => b.checked = false);
    
    // Clear the search input and reset visibility
    searchInput.value = '';
    filterIngredientsOnTyping();
    
    updateBadgeCounter();
    resultsDisplay.innerHTML = `
        <div class="initial-state-msg">
            <span class="big-icon">🍲</span> Workspace cleared. Select items to begin.
        </div>`;
});

checkboxes.forEach(b => b.addEventListener('change', updateBadgeCounter));
findRecipesBtn.addEventListener('click', executeRecipeGeneration);
searchInput.addEventListener('input', filterIngredientsOnTyping);
document.addEventListener('DOMContentLoaded', initTheme);