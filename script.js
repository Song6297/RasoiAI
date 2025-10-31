// Load recipe data
document.write('<script src="recipes-data.js"></script>');

// Waste Management Data (from previous version)
const wasteManagement = [
  {
    icon: "🥬",
    title: "Vegetable Scraps",
    description: "Don't throw away vegetable peels and scraps - they're valuable resources.",
    tips: [
      "Make vegetable stock from peels, ends, and stems",
      "Compost in your garden or use a composting service",
      "Regrow vegetables like green onions and celery in water",
      "Use potato peels to make crispy chips",
      "Freeze scraps until you have enough for stock"
    ]
  },
  {
    icon: "🍞",
    title: "Stale Bread",
    description: "Bread past its prime can be transformed into delicious dishes.",
    tips: [
      "Make breadcrumbs for coating or toppings",
      "Create croutons for salads and soups",
      "Prepare bread pudding or French toast",
      "Use for panzanella (Italian bread salad)",
      "Feed to birds or use in compost"
    ]
  },
  {
    icon: "🍌",
    title: "Overripe Fruits",
    description: "Brown bananas and soft fruits are perfect for cooking and baking.",
    tips: [
      "Freeze bananas for smoothies or nice cream",
      "Bake banana bread or muffins",
      "Make fruit compote or jam",
      "Blend into smoothies or sauces",
      "Dehydrate to make fruit chips"
    ]
  },
  {
    icon: "☕",
    title: "Coffee Grounds",
    description: "Used coffee grounds have many practical applications.",
    tips: [
      "Add to compost for nitrogen-rich soil",
      "Use as natural fertilizer for plants",
      "Scrub pots and pans (natural abrasive)",
      "Neutralize odors in refrigerator",
      "Exfoliate skin in DIY beauty treatments"
    ]
  },
  {
    icon: "🥚",
    title: "Eggshells",
    description: "Calcium-rich eggshells are useful in gardens and homes.",
    tips: [
      "Crush and add to compost",
      "Use as calcium supplement for plants",
      "Deter slugs and snails in garden",
      "Add to bird feeders for calcium",
      "Clean pots with crushed shells"
    ]
  },
  {
    icon: "🧃",
    title: "Citrus Peels",
    description: "Orange, lemon, and lime peels are aromatic and versatile.",
    tips: [
      "Make candied peels for desserts",
      "Create natural all-purpose cleaner",
      "Infuse in vinegar for cleaning solution",
      "Dry and use as fire starters",
      "Zest and freeze for future recipes"
    ]
  },
  {
    icon: "🍗",
    title: "Meat & Bones",
    description: "Animal products require special handling for sustainability.",
    tips: [
      "Make bone broth from chicken or beef bones",
      "Render fat for cooking (lard, tallow)",
      "Freeze meat scraps for stock",
      "Compost in specialized bins only",
      "Feed appropriate scraps to pets (consult vet)"
    ]
  },
  {
    icon: "🧀",
    title: "Dairy Products",
    description: "Expired dairy can still be useful in various ways.",
    tips: [
      "Use sour milk for baking (pancakes, biscuits)",
      "Make cheese from milk about to expire",
      "Feed to chickens if you have them",
      "Use yogurt as face mask",
      "Compost in small amounts"
    ]
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all sections
  initializeAIGenerator();
  initializeRecipeLibrary();
  initializeIndianRecipes();
  initializeSouthIndianRecipes();
  initializeWasteRecipes();
  initializeKitchenTips();
  initializeWasteManagement();
  initializeNavigation();
  initializeFilters();

  // ===== AI RECIPE GENERATOR =====
  function initializeAIGenerator() {
    const ingredientsInput = document.getElementById('ingredientsInput');
    const addIngredientBtn = document.getElementById('addIngredientBtn');
    const ingredientTags = document.getElementById('ingredientTags');
    const generateBtn = document.getElementById('generateBtn');
    const resultsSection = document.getElementById('resultsSection');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const recipeResult = document.getElementById('recipeResult');
    const placeholderCard = document.getElementById('placeholderCard');

    let ingredients = [];

    // Add Ingredients
    addIngredientBtn.addEventListener('click', () => {
      addIngredientFromText(ingredientsInput.value);
    });

    ingredientsInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        addIngredientFromText(ingredientsInput.value);
      }
    });

    function addIngredientFromText(text) {
      if (!text) return;
      text.split(',').map(s => s.trim()).filter(Boolean).forEach(t => {
        if (!ingredients.includes(t.toLowerCase())) {
          ingredients.push(t.toLowerCase());
        }
      });
      ingredientsInput.value = '';
      renderTags();
    }

    function renderTags() {
      ingredientTags.innerHTML = '';
      ingredients.forEach((ing) => {
        const tag = document.createElement('div');
        tag.className = 'ingredient-tag';
        tag.innerHTML = `
          ${ing}
          <button class="remove-tag" onclick="this.parentElement.remove()">&times;</button>
        `;
        tag.querySelector('.remove-tag').addEventListener('click', () => {
          ingredients = ingredients.filter(i => i !== ing);
          renderTags();
        });
        ingredientTags.appendChild(tag);
      });
    }

    // Get Preferences
    function getPreferences() {
      const prefs = [];
      ['vegetarian', 'vegan', 'lowCalorie', 'highProtein', 'glutenFree', 'keto'].forEach(id => {
        const checkbox = document.getElementById(id);
        if (checkbox && checkbox.checked) {
          prefs.push(checkbox.value);
        }
      });
      return prefs;
    }

    // Generate Recipe
    generateBtn.addEventListener('click', async () => {
      if (ingredients.length === 0) {
        alert('Please add at least one ingredient');
        return;
      }

      // Show loading
      placeholderCard.style.display = 'none';
      resultsSection.style.display = 'block';
      loadingSpinner.style.display = 'flex';
      recipeResult.style.display = 'none';

      try {
        const prefs = getPreferences();
        
        // Simulate AI processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Generate recipe with health info and warnings
        const response = generateDummyRecipe(ingredients, prefs);
        
        // Display result
        loadingSpinner.style.display = 'none';
        recipeResult.style.display = 'block';
        recipeResult.innerHTML = `<div style="white-space: pre-wrap; line-height: 1.8;">${escapeHtml(response)}</div>`;
      } catch (error) {
        loadingSpinner.style.display = 'none';
        recipeResult.style.display = 'block';
        recipeResult.innerHTML = `
          <div style="padding: 2rem; text-align: center; color: #d32f2f;">
            <h3>⚠️ Error</h3>
            <p>${escapeHtml(error.message)}</p>
            <p style="margin-top: 1rem; font-size: 0.875rem;">
              Please try again.
            </p>
          </div>
        `;
      }
    });

    function escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    // Generate Dummy Recipe with Health Info and Warnings
    function generateDummyRecipe(ings, prefs) {
      const mainIng = ings[0] || 'mixed ingredients';
      const recipeName = generateRecipeName(ings, prefs);
      const warnings = getIngredientWarnings(ings);
      const healthBenefits = getHealthBenefits(ings, prefs);
      const nutritionInfo = getNutritionInfo(ings, prefs);
      
      let recipe = `🍳 ${recipeName}\n\n`;
      recipe += `📝 Description:\n`;
      recipe += `A delicious and nutritious dish featuring ${ings.slice(0, 3).join(', ')}${ings.length > 3 ? ' and more' : ''}. `;
      recipe += prefs.length > 0 ? `This recipe is ${prefs.join(', ')} friendly.\n\n` : '\n\n';
      
      // Health Warnings
      if (warnings.length > 0) {
        recipe += `⚠️ HEALTH WARNINGS & PRECAUTIONS:\n`;
        warnings.forEach(warning => {
          recipe += `• ${warning}\n`;
        });
        recipe += `\n`;
      }
      
      // Health Benefits
      recipe += `✨ HEALTH BENEFITS:\n`;
      healthBenefits.forEach(benefit => {
        recipe += `• ${benefit}\n`;
      });
      recipe += `\n`;
      
      recipe += `⏱️ Cooking Time: ${getCookingTime(ings)} minutes\n`;
      recipe += `🍽️ Servings: 2-3 people\n\n`;
      
      recipe += `🥗 INGREDIENTS:\n`;
      ings.forEach(ing => {
        recipe += `• ${getQuantity(ing)} ${ing}\n`;
      });
      recipe += getAdditionalIngredients(prefs);
      recipe += `\n`;
      
      recipe += `👨‍🍳 INSTRUCTIONS:\n`;
      recipe += getInstructions(ings, prefs);
      recipe += `\n`;
      
      recipe += `📊 NUTRITIONAL INFORMATION (per serving):\n`;
      recipe += `• Calories: ${nutritionInfo.calories} kcal\n`;
      recipe += `• Protein: ${nutritionInfo.protein}g\n`;
      recipe += `• Carbohydrates: ${nutritionInfo.carbs}g\n`;
      recipe += `• Fats: ${nutritionInfo.fats}g\n`;
      recipe += `• Fiber: ${nutritionInfo.fiber}g\n\n`;
      
      recipe += `💡 PRO TIPS:\n`;
      recipe += getTips(ings, prefs);
      
      return recipe;
    }

    function generateRecipeName(ings, prefs) {
      const styles = ['Delicious', 'Healthy', 'Nutritious', 'Wholesome', 'Flavorful'];
      const dishes = ['Bowl', 'Stir-Fry', 'Curry', 'Salad', 'Mix', 'Delight'];
      const style = styles[Math.floor(Math.random() * styles.length)];
      const dish = dishes[Math.floor(Math.random() * dishes.length)];
      const main = ings[0] ? ings[0].charAt(0).toUpperCase() + ings[0].slice(1) : 'Mixed';
      return `${style} ${main} ${dish}`;
    }

    function getIngredientWarnings(ings) {
      const warnings = [];
      const warningMap = {
        'chicken': 'Ensure chicken is cooked to internal temperature of 165°F (74°C) to prevent foodborne illness',
        'egg': 'Raw or undercooked eggs may contain Salmonella. Cook thoroughly if pregnant or immunocompromised',
        'eggs': 'Raw or undercooked eggs may contain Salmonella. Cook thoroughly if pregnant or immunocompromised',
        'peanut': 'ALLERGEN WARNING: Contains peanuts. Can cause severe allergic reactions in sensitive individuals',
        'peanuts': 'ALLERGEN WARNING: Contains peanuts. Can cause severe allergic reactions in sensitive individuals',
        'shellfish': 'ALLERGEN WARNING: Shellfish can cause severe allergic reactions. Ensure freshness to avoid food poisoning',
        'shrimp': 'ALLERGEN WARNING: Shellfish allergen. Cook thoroughly and check for freshness',
        'milk': 'Contains lactose. Not suitable for lactose-intolerant individuals unless using lactose-free alternatives',
        'cheese': 'High in saturated fat and sodium. Consume in moderation if managing cholesterol or blood pressure',
        'butter': 'High in saturated fat. Use in moderation, especially for heart health concerns',
        'mushroom': 'Only use cultivated mushrooms. Never consume wild mushrooms unless identified by an expert',
        'mushrooms': 'Only use cultivated mushrooms. Never consume wild mushrooms unless identified by an expert',
        'spinach': 'High in oxalates. People with kidney stones should consume in moderation',
        'soy': 'ALLERGEN WARNING: Contains soy. May interact with thyroid medication',
        'wheat': 'Contains gluten. Not suitable for celiac disease or gluten sensitivity',
        'flour': 'Contains gluten. Not suitable for celiac disease or gluten sensitivity',
        'fish': 'Check for bones before serving. Pregnant women should avoid high-mercury fish',
        'honey': 'Never give honey to infants under 12 months due to botulism risk',
        'salt': 'Use in moderation. Excessive sodium intake can raise blood pressure',
        'sugar': 'High glycemic index. Diabetics should monitor portion sizes carefully'
      };
      
      ings.forEach(ing => {
        const lower = ing.toLowerCase();
        Object.keys(warningMap).forEach(key => {
          if (lower.includes(key)) {
            if (!warnings.includes(warningMap[key])) {
              warnings.push(warningMap[key]);
            }
          }
        });
      });
      
      return warnings;
    }

    function getHealthBenefits(ings, prefs) {
      const benefits = [];
      const benefitMap = {
        'tomato': 'Rich in lycopene, an antioxidant that supports heart health and may reduce cancer risk',
        'tomatoes': 'Rich in lycopene, an antioxidant that supports heart health and may reduce cancer risk',
        'spinach': 'Excellent source of iron, vitamin K, and folate for bone and blood health',
        'broccoli': 'High in vitamin C, fiber, and sulforaphane which has anti-cancer properties',
        'carrot': 'Rich in beta-carotene for eye health and immune system support',
        'carrots': 'Rich in beta-carotene for eye health and immune system support',
        'garlic': 'Contains allicin with antibacterial properties and may help lower blood pressure',
        'ginger': 'Anti-inflammatory properties, aids digestion, and may reduce nausea',
        'turmeric': 'Contains curcumin, a powerful anti-inflammatory and antioxidant compound',
        'chicken': 'Excellent source of lean protein for muscle building and repair',
        'fish': 'Rich in omega-3 fatty acids for brain and heart health',
        'salmon': 'High in omega-3 fatty acids and vitamin D for cardiovascular health',
        'rice': 'Good source of energy from complex carbohydrates',
        'quinoa': 'Complete protein with all 9 essential amino acids, high in fiber',
        'oats': 'High in soluble fiber (beta-glucan) that helps lower cholesterol',
        'beans': 'Excellent plant-based protein and fiber source for digestive health',
        'lentils': 'High in protein, fiber, and iron - great for vegetarian diets',
        'avocado': 'Rich in healthy monounsaturated fats and potassium',
        'olive oil': 'Heart-healthy monounsaturated fats with anti-inflammatory properties',
        'nuts': 'Healthy fats, protein, and vitamin E for heart and brain health',
        'berries': 'Packed with antioxidants and vitamin C for immune support',
        'yogurt': 'Probiotics support gut health and digestion',
        'kale': 'Nutrient-dense superfood with vitamins A, C, K and calcium'
      };
      
      ings.forEach(ing => {
        const lower = ing.toLowerCase();
        Object.keys(benefitMap).forEach(key => {
          if (lower.includes(key)) {
            if (!benefits.includes(benefitMap[key])) {
              benefits.push(benefitMap[key]);
            }
          }
        });
      });
      
      if (benefits.length === 0) {
        benefits.push('Provides essential nutrients and energy for daily activities');
        benefits.push('Balanced combination of ingredients for a nutritious meal');
      }
      
      if (prefs.includes('vegetarian') || prefs.includes('vegan')) {
        benefits.push('Plant-based diet may reduce risk of chronic diseases');
      }
      if (prefs.includes('high-protein')) {
        benefits.push('High protein content supports muscle growth and satiety');
      }
      if (prefs.includes('low-calorie')) {
        benefits.push('Lower calorie content helps with weight management');
      }
      
      return benefits.slice(0, 4);
    }

    function getNutritionInfo(ings, prefs) {
      let calories = 250 + (ings.length * 30);
      let protein = 15 + (ings.length * 2);
      let carbs = 30 + (ings.length * 3);
      let fats = 10 + (ings.length * 1.5);
      let fiber = 5 + (ings.length * 0.5);
      
      if (prefs.includes('low-calorie')) {
        calories = Math.floor(calories * 0.7);
        fats = Math.floor(fats * 0.6);
      }
      if (prefs.includes('high-protein')) {
        protein = Math.floor(protein * 1.5);
      }
      if (prefs.includes('keto')) {
        carbs = Math.floor(carbs * 0.3);
        fats = Math.floor(fats * 1.8);
      }
      
      return {
        calories: Math.floor(calories),
        protein: Math.floor(protein),
        carbs: Math.floor(carbs),
        fats: Math.floor(fats),
        fiber: Math.floor(fiber)
      };
    }

    function getQuantity(ing) {
      const quantities = ['1 cup', '2 cups', '200g', '150g', '3 tbsp', '2 tbsp', '1 tsp', '2 tsp', '1/2 cup'];
      return quantities[Math.floor(Math.random() * quantities.length)];
    }

    function getAdditionalIngredients(prefs) {
      let additional = '• 2 tbsp olive oil\n• Salt to taste\n• Black pepper to taste\n';
      if (!prefs.includes('vegan')) {
        additional += '• 1 tbsp butter (optional)\n';
      }
      return additional;
    }

    function getCookingTime(ings) {
      return 20 + (ings.length * 5);
    }

    function getInstructions(ings, prefs) {
      let instructions = '';
      instructions += '1. Wash and prepare all ingredients. Cut into uniform pieces for even cooking.\n';
      instructions += '2. Heat oil in a large pan over medium heat.\n';
      instructions += `3. Add ${ings[0] || 'main ingredient'} and cook for 5-7 minutes until tender.\n`;
      if (ings.length > 1) {
        instructions += `4. Add ${ings.slice(1, 3).join(' and ')} and stir well.\n`;
      }
      instructions += '5. Season with salt, pepper, and your choice of herbs.\n';
      instructions += '6. Cook for another 8-10 minutes, stirring occasionally.\n';
      instructions += '7. Taste and adjust seasoning as needed.\n';
      instructions += '8. Serve hot and enjoy your healthy meal!\n';
      return instructions;
    }

    function getTips(ings, prefs) {
      let tips = '';
      tips += '• Prep all ingredients before starting (mise en place) for smoother cooking\n';
      tips += '• Don\'t overcrowd the pan - cook in batches if needed for better browning\n';
      tips += '• Taste and adjust seasoning at the end for perfect flavor balance\n';
      if (prefs.includes('low-calorie')) {
        tips += '• Use cooking spray instead of oil to reduce calories further\n';
      }
      if (prefs.includes('high-protein')) {
        tips += '• Add extra protein sources like tofu, beans, or lean meat for more protein\n';
      }
      tips += '• Store leftovers in airtight containers in the refrigerator for up to 3 days\n';
      return tips;
    }
  }

  // Initialize Recipe Library (International)
  function initializeRecipeLibrary() {
    const container = document.getElementById('recipeLibrary');
    if (!container) return;

    internationalRecipes.forEach(recipe => {
      const card = createRecipeCard(recipe);
      container.appendChild(card);
    });
  }

  // Initialize Indian Recipes
  function initializeIndianRecipes() {
    const container = document.getElementById('indianRecipes');
    if (!container) return;

    indianRecipes.forEach(recipe => {
      const card = createRecipeCard(recipe);
      container.appendChild(card);
    });
  }

  // Initialize South Indian Recipes
  function initializeSouthIndianRecipes() {
    const container = document.getElementById('southIndianRecipes');
    if (!container) return;

    southIndianRecipes.forEach(recipe => {
      const card = createRecipeCard(recipe);
      container.appendChild(card);
    });
  }

  // Initialize Zero Waste Recipes
  function initializeWasteRecipes() {
    const container = document.getElementById('wasteRecipes');
    if (!container) return;

    wasteRecipes.forEach(recipe => {
      const card = createRecipeCard(recipe);
      container.appendChild(card);
    });
  }

  // Create Recipe Card
  function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.dataset.type = recipe.type;
    card.dataset.time = parseInt(recipe.time);
    
    // Use image if available, otherwise fallback to icon
    const imageContent = recipe.image 
      ? `<img src="${recipe.image}" alt="${recipe.title}" loading="lazy">`
      : recipe.icon;
    
    card.innerHTML = `
      <div class="recipe-card-image">${imageContent}</div>
      <div class="recipe-card-content">
        <span class="recipe-card-category">${recipe.category}</span>
        <h3 class="recipe-card-title">${recipe.title}</h3>
        <div class="recipe-card-meta">
          <span>⏱️ ${recipe.time}</span>
          <span>🍽️ ${recipe.servings} servings</span>
          <span>🔥 ${recipe.calories} cal</span>
        </div>
        <p class="recipe-card-description">${recipe.description}</p>
        <div class="recipe-card-tags">
          <span class="recipe-tag">${recipe.difficulty}</span>
          <span class="recipe-tag">${recipe.type}</span>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => showRecipeModal(recipe));
    return card;
  }

  // Show Recipe Modal
  function showRecipeModal(recipe) {
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed; top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0,0,0,0.8); z-index: 1000;
      display: flex; align-items: center; justify-content: center;
      padding: 2rem; animation: fadeIn 0.3s;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
      background: white; max-width: 800px; width: 100%;
      max-height: 90vh; overflow-y: auto; padding: 3rem;
      position: relative; border-radius: 12px;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    `;
    
    content.innerHTML = `
      <button onclick="this.closest('[style*=fixed]').remove()" style="
        position: absolute; top: 1.5rem; right: 1.5rem;
        background: none; border: none; font-size: 2rem;
        cursor: pointer; color: #666; width: 40px; height: 40px;
        display: flex; align-items: center; justify-content: center;
        border-radius: 50%; transition: all 0.3s;
      " onmouseover="this.style.background='#f0f0f0'" onmouseout="this.style.background='none'">&times;</button>
      
      <div style="text-align: center; margin-bottom: 2rem;">
        <div style="font-size: 5rem; margin-bottom: 1rem;">${recipe.icon}</div>
        <h2 style="font-family: var(--font-serif); font-size: 2.5rem; margin-bottom: 0.5rem; color: #1A1A1A;">${recipe.title}</h2>
        <p style="color: #666; font-size: 1.125rem;">${recipe.description}</p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 1rem; margin-bottom: 2rem; padding: 1.5rem; background: #f5f5f5; border-radius: 8px;">
        <div style="text-align: center;">
          <div style="font-size: 0.875rem; color: #999; text-transform: uppercase; letter-spacing: 0.05em;">Time</div>
          <div style="font-size: 1.25rem; font-weight: 600; color: #1A1A1A;">⏱️ ${recipe.time}</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 0.875rem; color: #999; text-transform: uppercase; letter-spacing: 0.05em;">Servings</div>
          <div style="font-size: 1.25rem; font-weight: 600; color: #1A1A1A;">🍽️ ${recipe.servings}</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 0.875rem; color: #999; text-transform: uppercase; letter-spacing: 0.05em;">Calories</div>
          <div style="font-size: 1.25rem; font-weight: 600; color: #1A1A1A;">🔥 ${recipe.calories}</div>
        </div>
        <div style="text-align: center;">
          <div style="font-size: 0.875rem; color: #999; text-transform: uppercase; letter-spacing: 0.05em;">Protein</div>
          <div style="font-size: 1.25rem; font-weight: 600; color: #1A1A1A;">💪 ${recipe.protein}</div>
        </div>
      </div>

      <div style="margin-bottom: 2rem;">
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 1rem; color: #1A1A1A;">✨ Health Benefits</h3>
        <ul style="margin-left: 1.5rem; line-height: 1.8;">
          ${recipe.healthBenefits.map(benefit => `<li style="margin-bottom: 0.5rem; color: #333;">${benefit}</li>`).join('')}
        </ul>
      </div>

      <div style="margin-bottom: 2rem;">
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 1rem; color: #1A1A1A;">🛒 Ingredients</h3>
        <ul style="margin-left: 1.5rem; line-height: 1.8;">
          ${recipe.ingredients.map(ing => `<li style="margin-bottom: 0.5rem; color: #333;">${ing}</li>`).join('')}
        </ul>
      </div>

      <div style="margin-bottom: 2rem;">
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 1rem; color: #1A1A1A;">👨‍🍳 Instructions</h3>
        <ol style="margin-left: 1.5rem; line-height: 1.8;">
          ${recipe.instructions.map(step => `<li style="margin-bottom: 1rem; color: #333;">${step}</li>`).join('')}
        </ol>
      </div>

      <div style="margin-bottom: 2rem; padding: 1.5rem; background: #FFF9F0; border-left: 4px solid #D4A574; border-radius: 4px;">
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 1rem; color: #1A1A1A;">💡 Pro Tips</h3>
        <ul style="margin-left: 1.5rem; line-height: 1.8;">
          ${recipe.tips.map(tip => `<li style="margin-bottom: 0.5rem; color: #333;">${tip}</li>`).join('')}
        </ul>
      </div>

      <div style="padding: 1.5rem; background: #F0F8FF; border-radius: 8px;">
        <h3 style="font-family: var(--font-serif); font-size: 1.25rem; margin-bottom: 1rem; color: #1A1A1A;">🔄 Substitutions</h3>
        ${Object.entries(recipe.substitutions).map(([key, value]) => `
          <div style="margin-bottom: 0.75rem;">
            <strong style="color: #1A1A1A;">${key}:</strong> <span style="color: #666;">${value}</span>
          </div>
        `).join('')}
      </div>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });
  }

  // Initialize Kitchen Tips
  function initializeKitchenTips() {
    const container = document.getElementById('kitchenTips');
    if (!container) return;

    kitchenTips.forEach(tip => {
      const card = document.createElement('div');
      card.className = 'tip-card';
      card.innerHTML = `
        <div class="tip-card-icon">${tip.icon}</div>
        <h3 class="tip-card-title">${tip.title}</h3>
        <p class="tip-card-description">${tip.description}</p>
      `;
      container.appendChild(card);
    });
  }

  // Initialize Waste Management
  function initializeWasteManagement() {
    const container = document.getElementById('wasteManagement');
    if (!container) return;

    wasteManagement.forEach(item => {
      const card = document.createElement('div');
      card.className = 'waste-card';
      card.innerHTML = `
        <div class="waste-card-icon">${item.icon}</div>
        <h3 class="waste-card-title">${item.title}</h3>
        <p class="waste-card-description">${item.description}</p>
        <ul class="waste-card-list">
          ${item.tips.map(tip => `<li>${tip}</li>`).join('')}
        </ul>
      `;
      container.appendChild(card);
    });
  }

  // Initialize Navigation
  function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Update active state
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        // Smooth scroll to section
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // Initialize Filters
  function initializeFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const recipeCards = document.querySelectorAll('#recipeLibrary .recipe-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;

        recipeCards.forEach(card => {
          if (filter === 'all') {
            card.style.display = 'block';
          } else if (filter === 'vegetarian') {
            card.style.display = card.dataset.type === 'vegetarian' ? 'block' : 'none';
          } else if (filter === 'non-veg') {
            card.style.display = card.dataset.type === 'non-veg' ? 'block' : 'none';
          } else if (filter === 'quick') {
            card.style.display = card.dataset.time <= 30 ? 'block' : 'none';
          } else if (filter === 'healthy') {
            card.style.display = card.dataset.type === 'vegetarian' ? 'block' : 'none';
          }
        });
      });
    });
  }
});
