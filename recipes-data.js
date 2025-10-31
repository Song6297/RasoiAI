// ===== COMPREHENSIVE RECIPE DATABASE =====

// International Recipes
const internationalRecipes = [
  {
    title: "Classic Margherita Pizza",
    category: "Italian",
    time: "30 min",
    icon: "🍕",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 2,
    calories: 650,
    protein: "25g",
    carbs: "85g",
    fats: "22g",
    description: "Authentic Italian pizza with fresh mozzarella, tomatoes, and basil.",
    healthBenefits: ["Rich in calcium from cheese", "Lycopene from tomatoes", "Antioxidants from basil"],
    ingredients: [
      "300g pizza dough",
      "200g tomato sauce",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tbsp olive oil",
      "Salt to taste"
    ],
    instructions: [
      "Preheat oven to 475°F (245°C)",
      "Roll out pizza dough to 12-inch circle",
      "Spread tomato sauce evenly",
      "Tear mozzarella and distribute",
      "Drizzle with olive oil",
      "Bake for 12-15 minutes until golden",
      "Top with fresh basil before serving"
    ],
    tips: ["Use a pizza stone for crispier crust", "Let dough come to room temperature", "Don't overload with toppings"],
    substitutions: {
      "mozzarella": "vegan cheese or paneer",
      "wheat dough": "cauliflower crust for low-carb"
    }
  },
  {
    title: "Chicken Stir-Fry",
    category: "Asian",
    time: "20 min",
    icon: "🥘",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&h=400&fit=crop",
    type: "non-veg",
    difficulty: "easy",
    servings: 2,
    calories: 420,
    protein: "35g",
    carbs: "28g",
    fats: "18g",
    description: "Quick and healthy stir-fry with tender chicken and crisp vegetables.",
    healthBenefits: ["High protein", "Rich in vitamins from vegetables", "Low in saturated fats"],
    ingredients: [
      "300g chicken breast, sliced",
      "1 bell pepper, sliced",
      "1 cup broccoli florets",
      "3 tbsp soy sauce",
      "2 cloves garlic, minced",
      "1 tbsp ginger, grated",
      "2 tbsp vegetable oil",
      "1 tsp sesame oil"
    ],
    instructions: [
      "Heat wok or large pan over high heat",
      "Add oil and swirl to coat",
      "Cook chicken until golden (5-6 min)",
      "Remove chicken, set aside",
      "Stir-fry vegetables for 3-4 min",
      "Add garlic and ginger, cook 30 seconds",
      "Return chicken, add soy sauce",
      "Toss everything together, drizzle sesame oil"
    ],
    tips: ["Cut ingredients uniformly for even cooking", "Have all ingredients ready before starting", "Don't overcrowd the pan"],
    substitutions: {
      "chicken": "tofu or paneer for vegetarian",
      "soy sauce": "tamari for gluten-free"
    }
  },
  {
    title: "Greek Salad",
    category: "Mediterranean",
    time: "15 min",
    icon: "🥗",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 2,
    calories: 280,
    protein: "8g",
    carbs: "15g",
    fats: "22g",
    description: "Fresh and crisp salad with feta cheese, olives, and tangy dressing.",
    healthBenefits: ["High in fiber", "Heart-healthy fats", "Rich in antioxidants"],
    ingredients: [
      "2 cucumbers, chopped",
      "3 tomatoes, chopped",
      "1 red onion, sliced",
      "150g feta cheese, cubed",
      "1/2 cup Kalamata olives",
      "3 tbsp olive oil",
      "1 tbsp lemon juice",
      "1 tsp dried oregano"
    ],
    instructions: [
      "Chop all vegetables into bite-sized pieces",
      "Combine in large bowl",
      "Add feta cheese and olives",
      "Whisk together olive oil, lemon juice, oregano",
      "Pour dressing over salad",
      "Toss gently and serve immediately"
    ],
    tips: ["Use ripe, firm tomatoes", "Chill vegetables before assembling", "Add dressing just before serving"],
    substitutions: {
      "feta": "paneer or tofu for different flavor",
      "olives": "capers for similar brininess"
    }
  }
];

// North Indian Recipes
const indianRecipes = [
  {
    title: "Butter Chicken (Murgh Makhani)",
    category: "North Indian",
    time: "45 min",
    icon: "🍗",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&h=400&fit=crop",
    type: "non-veg",
    difficulty: "medium",
    servings: 4,
    calories: 520,
    protein: "38g",
    carbs: "18g",
    fats: "35g",
    description: "Creamy, rich tomato-based curry with tender chicken pieces.",
    healthBenefits: ["High protein", "Rich in vitamin A from tomatoes", "Contains healthy fats"],
    ingredients: [
      "500g chicken, cubed",
      "200g tomato puree",
      "100ml heavy cream",
      "3 tbsp butter",
      "2 onions, chopped",
      "4 cloves garlic",
      "1 inch ginger",
      "2 tsp garam masala",
      "1 tsp red chili powder",
      "1 tsp kasuri methi (dried fenugreek)",
      "Salt to taste"
    ],
    instructions: [
      "Marinate chicken with yogurt, ginger-garlic paste, salt for 30 min",
      "Heat butter in pan, sauté onions until golden",
      "Add ginger-garlic paste, cook 2 min",
      "Add tomato puree, cook until oil separates",
      "Add spices, cook for 2 min",
      "Add marinated chicken, cook 15-20 min",
      "Stir in cream and kasuri methi",
      "Simmer for 5 min, garnish with cream"
    ],
    tips: ["Marinate chicken overnight for best flavor", "Use tomato puree, not sauce", "Kasuri methi adds authentic flavor"],
    substitutions: {
      "chicken": "paneer for vegetarian version",
      "cream": "cashew paste for dairy-free",
      "butter": "ghee for traditional taste"
    }
  },
  {
    title: "Chole Bhature",
    category: "North Indian",
    time: "60 min",
    icon: "🫓",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "medium",
    servings: 4,
    calories: 580,
    protein: "18g",
    carbs: "78g",
    fats: "22g",
    description: "Spicy chickpea curry served with fluffy deep-fried bread.",
    healthBenefits: ["High in protein and fiber", "Good source of iron", "Complex carbohydrates"],
    ingredients: [
      "2 cups chickpeas, soaked overnight",
      "2 onions, chopped",
      "3 tomatoes, pureed",
      "2 tsp chole masala",
      "1 tsp cumin seeds",
      "2 bay leaves",
      "For Bhature: 2 cups maida, 1/2 cup yogurt, 1 tsp baking powder",
      "Oil for deep frying"
    ],
    instructions: [
      "Pressure cook chickpeas with salt and tea bag for color",
      "Heat oil, add cumin and bay leaves",
      "Sauté onions until golden",
      "Add tomato puree, cook until oil separates",
      "Add chole masala and cooked chickpeas",
      "Simmer for 20 min",
      "For bhature: knead dough with yogurt, rest 2 hours",
      "Roll and deep fry until puffed and golden"
    ],
    tips: ["Tea bag gives authentic dark color", "Let bhature dough rest properly", "Serve hot for best taste"],
    substitutions: {
      "maida": "whole wheat for healthier option",
      "deep frying": "bake bhature for less oil"
    }
  },
  {
    title: "Paneer Tikka Masala",
    category: "North Indian",
    time: "40 min",
    icon: "🧀",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "medium",
    servings: 4,
    calories: 450,
    protein: "22g",
    carbs: "25g",
    fats: "28g",
    description: "Grilled cottage cheese in creamy tomato gravy.",
    healthBenefits: ["High in protein and calcium", "Rich in vitamins", "Good for bone health"],
    ingredients: [
      "400g paneer, cubed",
      "1 cup yogurt",
      "200g tomato puree",
      "100ml cream",
      "2 tbsp tikka masala",
      "1 tbsp ginger-garlic paste",
      "1 capsicum, cubed",
      "1 onion, cubed",
      "2 tbsp oil"
    ],
    instructions: [
      "Marinate paneer with yogurt, tikka masala, salt for 30 min",
      "Thread paneer, capsicum, onion on skewers",
      "Grill or pan-fry until charred",
      "For gravy: sauté onions, add ginger-garlic",
      "Add tomato puree, cook until thick",
      "Add cream and spices",
      "Add grilled paneer, simmer 5 min"
    ],
    tips: ["Don't over-marinate paneer", "Char paneer for smoky flavor", "Use fresh cream for best taste"],
    substitutions: {
      "paneer": "tofu for vegan version",
      "cream": "coconut milk for dairy-free"
    }
  },
  {
    title: "Rajma Chawal",
    category: "North Indian",
    time: "50 min",
    icon: "🍛",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 4,
    calories: 420,
    protein: "16g",
    carbs: "68g",
    fats: "8g",
    description: "Red kidney beans curry served with steamed rice.",
    healthBenefits: ["High in protein and fiber", "Low in fat", "Good for heart health", "Stabilizes blood sugar"],
    ingredients: [
      "2 cups rajma (kidney beans), soaked overnight",
      "2 onions, chopped",
      "3 tomatoes, pureed",
      "2 tsp ginger-garlic paste",
      "1 tsp cumin seeds",
      "2 tsp rajma masala",
      "1 tsp red chili powder",
      "Fresh coriander",
      "2 cups basmati rice"
    ],
    instructions: [
      "Pressure cook rajma with salt for 5-6 whistles",
      "Heat oil, add cumin seeds",
      "Sauté onions until golden",
      "Add ginger-garlic paste, cook 2 min",
      "Add tomato puree, cook until oil separates",
      "Add spices and cooked rajma with water",
      "Simmer for 20-25 min until thick",
      "Cook rice separately, serve together"
    ],
    tips: ["Soak rajma overnight for better cooking", "Mash some beans for thicker gravy", "Serve with onion and lemon"],
    substitutions: {
      "rajma": "black beans or chickpeas",
      "white rice": "brown rice for healthier option"
    }
  }
];

// South Indian Recipes
const southIndianRecipes = [
  {
    title: "Masala Dosa",
    category: "South Indian",
    time: "30 min (+ fermentation)",
    icon: "🥞",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "medium",
    servings: 4,
    calories: 320,
    protein: "8g",
    carbs: "58g",
    fats: "8g",
    description: "Crispy rice and lentil crepe filled with spiced potato filling.",
    healthBenefits: ["Fermented food aids digestion", "Good source of carbs", "Low in fat", "Probiotic benefits"],
    ingredients: [
      "2 cups rice",
      "1/2 cup urad dal",
      "1/4 tsp fenugreek seeds",
      "For filling: 4 potatoes, 1 onion, curry leaves, mustard seeds",
      "2 green chilies",
      "1/2 tsp turmeric",
      "Oil for cooking"
    ],
    instructions: [
      "Soak rice and dal separately for 6 hours",
      "Grind to smooth batter, ferment overnight",
      "For filling: boil and mash potatoes",
      "Temper mustard, curry leaves, add onions",
      "Add turmeric, chilies, mix with potatoes",
      "Heat tawa, spread batter thin",
      "Cook until crispy, add filling",
      "Fold and serve with chutney and sambar"
    ],
    tips: ["Fermentation is key for taste", "Tawa should be hot but not smoking", "Spread batter in circular motion"],
    substitutions: {
      "rice": "use dosa mix for quick version",
      "potato": "mixed vegetables for variation"
    }
  },
  {
    title: "Idli Sambar",
    category: "South Indian",
    time: "25 min (+ fermentation)",
    icon: "🍚",
    image: "https://images.unsplash.com/photo-1589301773859-cb96e7fa5b8f?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "medium",
    servings: 4,
    calories: 180,
    protein: "6g",
    carbs: "35g",
    fats: "2g",
    description: "Steamed rice cakes served with lentil-vegetable stew.",
    healthBenefits: ["Low in calories and fat", "Easy to digest", "Probiotic benefits", "Rich in protein"],
    ingredients: [
      "2 cups idli rice",
      "1 cup urad dal",
      "For sambar: 1 cup toor dal, mixed vegetables",
      "2 tbsp sambar powder",
      "Tamarind pulp",
      "Curry leaves, mustard seeds"
    ],
    instructions: [
      "Soak rice and dal for 6 hours",
      "Grind separately, mix and ferment 8-12 hours",
      "Pour batter in idli molds, steam 10-12 min",
      "For sambar: cook dal and vegetables",
      "Add tamarind, sambar powder",
      "Temper with mustard, curry leaves",
      "Simmer for 10 min",
      "Serve idlis hot with sambar"
    ],
    tips: ["Fermentation makes idlis fluffy", "Don't over-grind the batter", "Steam on medium heat"],
    substitutions: {
      "idli rice": "regular rice works but texture differs",
      "toor dal": "moong dal for variation"
    }
  },
  {
    title: "Hyderabadi Biryani",
    category: "South Indian",
    time: "90 min",
    icon: "🍛",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500&h=400&fit=crop",
    type: "non-veg",
    difficulty: "hard",
    servings: 6,
    calories: 650,
    protein: "32g",
    carbs: "75g",
    fats: "25g",
    description: "Aromatic rice layered with spiced meat, cooked in dum style.",
    healthBenefits: ["High in protein", "Rich in aromatic spices", "Good source of energy"],
    ingredients: [
      "500g chicken/mutton",
      "3 cups basmati rice",
      "2 cups yogurt",
      "4 onions, sliced",
      "Whole spices (bay leaf, cinnamon, cardamom)",
      "2 tbsp biryani masala",
      "Saffron soaked in milk",
      "Mint and coriander leaves",
      "Ghee"
    ],
    instructions: [
      "Marinate meat with yogurt, spices for 2 hours",
      "Fry onions until golden brown",
      "Cook rice 70% done, drain",
      "Layer marinated meat in heavy pot",
      "Add fried onions, mint, coriander",
      "Layer rice on top",
      "Sprinkle saffron milk and ghee",
      "Cover and cook on dum (low heat) for 30-40 min"
    ],
    tips: ["Use aged basmati rice", "Dum cooking is essential", "Don't open lid while cooking"],
    substitutions: {
      "meat": "vegetables or paneer for vegetarian",
      "ghee": "oil for less richness"
    }
  },
  {
    title: "Medu Vada",
    category: "South Indian",
    time: "30 min (+ soaking)",
    icon: "🍩",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "medium",
    servings: 4,
    calories: 220,
    protein: "8g",
    carbs: "28g",
    fats: "9g",
    description: "Crispy lentil fritters with a soft center.",
    healthBenefits: ["High in protein", "Good source of fiber", "Contains iron"],
    ingredients: [
      "1 cup urad dal",
      "2 green chilies",
      "1 inch ginger",
      "Curry leaves",
      "1/4 tsp asafoetida",
      "Salt to taste",
      "Oil for deep frying"
    ],
    instructions: [
      "Soak urad dal for 4 hours",
      "Grind to fluffy batter with minimal water",
      "Add chopped chilies, ginger, curry leaves",
      "Add asafoetida and salt",
      "Heat oil for deep frying",
      "Wet hands, make hole in center of batter ball",
      "Slide into hot oil carefully",
      "Fry until golden brown on both sides"
    ],
    tips: ["Batter should be fluffy, not runny", "Make hole in center for even cooking", "Fry on medium heat"],
    substitutions: {
      "deep frying": "air fry for healthier option",
      "urad dal": "moong dal for variation"
    }
  },
  {
    title: "Pongal",
    category: "South Indian",
    time: "35 min",
    icon: "🍲",
    image: "https://images.unsplash.com/photo-1645177628172-a94c30a5e2c8?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 4,
    calories: 380,
    protein: "12g",
    carbs: "62g",
    fats: "10g",
    description: "Comforting rice and lentil dish tempered with spices.",
    healthBenefits: ["Easy to digest", "Good for stomach", "Balanced nutrition", "Warming and comforting"],
    ingredients: [
      "1 cup rice",
      "1/2 cup moong dal",
      "1 tsp cumin seeds",
      "1 tsp black pepper",
      "Curry leaves",
      "2 tbsp ghee",
      "Cashews",
      "Ginger, chopped",
      "Salt to taste"
    ],
    instructions: [
      "Dry roast moong dal until aromatic",
      "Pressure cook rice and dal together with 4 cups water",
      "Heat ghee, add cumin, pepper, curry leaves",
      "Add cashews and ginger, fry until golden",
      "Pour tempering over cooked rice-dal",
      "Mix well, adjust consistency with hot water",
      "Serve hot with coconut chutney"
    ],
    tips: ["Roasting dal enhances flavor", "Consistency should be porridge-like", "Serve immediately"],
    substitutions: {
      "ghee": "oil for vegan version",
      "moong dal": "toor dal works too"
    }
  }
];

// Kitchen Waste Recipes - Zero Waste Cooking
const wasteRecipes = [
  {
    title: "Vegetable Peel Chips",
    category: "Zero Waste",
    time: "25 min",
    icon: "🥔",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 2,
    calories: 120,
    protein: "2g",
    carbs: "18g",
    fats: "5g",
    description: "Crispy, nutritious chips made from potato, carrot, and beetroot peels.",
    healthBenefits: ["High in fiber", "Rich in vitamins", "Antioxidants from peels", "Low calorie snack"],
    ingredients: [
      "2 cups mixed vegetable peels (potato, carrot, beetroot, sweet potato)",
      "2 tbsp olive oil",
      "1 tsp salt",
      "1/2 tsp black pepper",
      "1/2 tsp paprika",
      "1/4 tsp garlic powder"
    ],
    instructions: [
      "Wash vegetable peels thoroughly",
      "Pat dry with paper towel",
      "Toss peels with olive oil and spices",
      "Spread on baking sheet in single layer",
      "Bake at 400°F (200°C) for 15-20 minutes",
      "Flip halfway through",
      "Bake until crispy and golden",
      "Cool and serve immediately"
    ],
    tips: ["Use organic vegetables when possible", "Ensure peels are completely dry", "Don't overlap on baking sheet", "Store in airtight container"],
    substitutions: {
      "olive oil": "any cooking oil",
      "spices": "customize to your taste"
    }
  },
  {
    title: "Vegetable Scrap Stock",
    category: "Zero Waste",
    time: "90 min",
    icon: "🍲",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 8,
    calories: 15,
    protein: "1g",
    carbs: "3g",
    fats: "0g",
    description: "Rich, flavorful stock made from vegetable scraps and peels.",
    healthBenefits: ["Nutrient-dense", "Boosts immunity", "Aids digestion", "Zero waste"],
    ingredients: [
      "4 cups vegetable scraps (onion skins, carrot tops, celery ends, herb stems)",
      "2 bay leaves",
      "1 tsp peppercorns",
      "3 cloves garlic (optional)",
      "8 cups water",
      "Salt to taste"
    ],
    instructions: [
      "Collect and freeze vegetable scraps until you have enough",
      "Add all scraps to large pot",
      "Cover with water",
      "Add bay leaves, peppercorns, garlic",
      "Bring to boil, then reduce to simmer",
      "Simmer uncovered for 60-90 minutes",
      "Strain through fine mesh sieve",
      "Season with salt, cool and store"
    ],
    tips: ["Avoid bitter vegetables like cabbage", "Freeze scraps in bags until ready", "Use within 5 days or freeze", "Great base for soups and curries"],
    substitutions: {
      "any scraps work": "onion, carrot, celery are best"
    }
  },
  {
    title: "Banana Peel Curry",
    category: "Zero Waste",
    time: "30 min",
    icon: "🍌",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "medium",
    servings: 4,
    calories: 180,
    protein: "4g",
    carbs: "28g",
    fats: "7g",
    description: "Traditional South Indian curry using banana peels - surprisingly delicious!",
    healthBenefits: ["High in fiber", "Rich in potassium", "Antioxidants", "Reduces food waste"],
    ingredients: [
      "Peels from 4 ripe bananas",
      "2 onions, chopped",
      "2 tomatoes, chopped",
      "1 tsp mustard seeds",
      "1 tsp cumin seeds",
      "Curry leaves",
      "2 green chilies",
      "1 tsp turmeric",
      "1 tsp coriander powder",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Wash banana peels thoroughly",
      "Scrape off inner white part, chop peels",
      "Boil peels for 5 minutes, drain",
      "Heat oil, add mustard and cumin seeds",
      "Add curry leaves and chilies",
      "Sauté onions until golden",
      "Add tomatoes, cook until soft",
      "Add spices and boiled peels",
      "Cook for 10 minutes, serve with rice"
    ],
    tips: ["Use organic bananas", "Remove any stickers", "Inner white part is edible too", "Tastes similar to eggplant"],
    substitutions: {
      "banana peels": "plantain peels work too"
    }
  },
  {
    title: "Stale Bread Pudding",
    category: "Zero Waste",
    time: "50 min",
    icon: "🍞",
    image: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 6,
    calories: 320,
    protein: "8g",
    carbs: "45g",
    fats: "12g",
    description: "Sweet, comforting dessert that transforms stale bread into magic.",
    healthBenefits: ["Uses leftover bread", "Good source of energy", "Contains calcium from milk"],
    ingredients: [
      "6 cups stale bread, cubed",
      "2 cups milk",
      "3 eggs",
      "3/4 cup sugar",
      "1 tsp vanilla extract",
      "1 tsp cinnamon",
      "1/4 cup raisins",
      "2 tbsp butter",
      "Pinch of salt"
    ],
    instructions: [
      "Preheat oven to 350°F (175°C)",
      "Grease baking dish with butter",
      "Place bread cubes in dish",
      "Whisk together milk, eggs, sugar, vanilla, cinnamon",
      "Pour mixture over bread",
      "Let soak for 15 minutes",
      "Sprinkle raisins on top",
      "Dot with butter pieces",
      "Bake for 40-45 minutes until golden",
      "Serve warm with cream or ice cream"
    ],
    tips: ["Any bread works - white, whole wheat, brioche", "Can add chocolate chips or nuts", "Make ahead and refrigerate", "Reheat in microwave"],
    substitutions: {
      "milk": "almond or coconut milk",
      "sugar": "honey or maple syrup",
      "raisins": "any dried fruit"
    }
  },
  {
    title: "Citrus Peel Candied Treats",
    category: "Zero Waste",
    time: "120 min",
    icon: "🍊",
    image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "medium",
    servings: 4,
    calories: 150,
    protein: "1g",
    carbs: "38g",
    fats: "0g",
    description: "Sweet, chewy candied peels from oranges, lemons, or limes.",
    healthBenefits: ["Rich in vitamin C", "Contains flavonoids", "Natural candy alternative", "Zero waste"],
    ingredients: [
      "Peels from 4 oranges/lemons",
      "2 cups sugar",
      "2 cups water",
      "Extra sugar for coating"
    ],
    instructions: [
      "Cut peels into thin strips",
      "Boil peels in water for 10 minutes, drain",
      "Repeat boiling 2 more times to remove bitterness",
      "Make syrup with sugar and water",
      "Add peels to syrup",
      "Simmer for 60-90 minutes until translucent",
      "Remove peels, let dry on rack for 1 hour",
      "Roll in sugar to coat",
      "Let dry completely, store in airtight container"
    ],
    tips: ["Use organic citrus", "Remove white pith for less bitterness", "Can dip in chocolate", "Lasts for weeks"],
    substitutions: {
      "white sugar": "coconut sugar for healthier option"
    }
  },
  {
    title: "Watermelon Rind Curry",
    category: "Zero Waste",
    time: "35 min",
    icon: "🍉",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784l67?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "medium",
    servings: 4,
    calories: 140,
    protein: "3g",
    carbs: "22g",
    fats: "6g",
    description: "Unique Indian curry using watermelon rind - crunchy and delicious!",
    healthBenefits: ["High in fiber", "Low calorie", "Rich in amino acids", "Reduces waste"],
    ingredients: [
      "3 cups watermelon rind (white part), cubed",
      "2 onions, chopped",
      "2 tomatoes, chopped",
      "1 tsp cumin seeds",
      "1 tsp coriander powder",
      "1/2 tsp turmeric",
      "1 tsp garam masala",
      "2 green chilies",
      "Curry leaves",
      "2 tbsp oil",
      "Salt to taste"
    ],
    instructions: [
      "Remove green skin and pink flesh from rind",
      "Cut white part into small cubes",
      "Heat oil, add cumin seeds",
      "Add onions, sauté until golden",
      "Add tomatoes, cook until soft",
      "Add all spices and chilies",
      "Add watermelon rind cubes",
      "Add 1/2 cup water",
      "Cover and cook for 15-20 minutes",
      "Garnish with curry leaves, serve with roti"
    ],
    tips: ["Rind should be firm, not mushy", "Tastes similar to cucumber", "Can pickle the rind too", "Great summer dish"],
    substitutions: {
      "watermelon rind": "bottle gourd works similarly"
    }
  },
  {
    title: "Carrot Top Pesto",
    category: "Zero Waste",
    time: "10 min",
    icon: "🥕",
    image: "https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 4,
    calories: 180,
    protein: "4g",
    carbs: "6g",
    fats: "16g",
    description: "Vibrant, flavorful pesto made from carrot greens instead of basil.",
    healthBenefits: ["High in vitamin K", "Antioxidants", "Healthy fats", "Zero waste"],
    ingredients: [
      "2 cups carrot tops (greens), washed",
      "1/2 cup walnuts or pine nuts",
      "1/2 cup parmesan cheese",
      "3 cloves garlic",
      "1/2 cup olive oil",
      "2 tbsp lemon juice",
      "Salt and pepper to taste"
    ],
    instructions: [
      "Wash carrot tops thoroughly",
      "Remove thick stems, use only leaves",
      "Add carrot tops, nuts, garlic to food processor",
      "Pulse until roughly chopped",
      "Add cheese, pulse again",
      "With processor running, slowly add olive oil",
      "Add lemon juice, salt, pepper",
      "Blend until smooth",
      "Use immediately or store in fridge"
    ],
    tips: ["Use organic carrots", "Blanch greens if too bitter", "Freeze in ice cube trays", "Great on pasta, bread, or vegetables"],
    substitutions: {
      "carrot tops": "beet greens or radish tops",
      "parmesan": "nutritional yeast for vegan",
      "walnuts": "any nuts or seeds"
    }
  },
  {
    title: "Broccoli Stem Stir-Fry",
    category: "Zero Waste",
    time: "20 min",
    icon: "🥦",
    image: "https://images.unsplash.com/photo-1628773822503-930a7eaecf80?w=500&h=400&fit=crop",
    type: "vegetarian",
    difficulty: "easy",
    servings: 2,
    calories: 160,
    protein: "6g",
    carbs: "14g",
    fats: "10g",
    description: "Crunchy, sweet stir-fry using broccoli stems that are usually discarded.",
    healthBenefits: ["High in fiber", "Rich in vitamin C", "Contains sulforaphane", "Crunchy texture"],
    ingredients: [
      "3 broccoli stems, peeled and sliced",
      "2 cloves garlic, minced",
      "1 inch ginger, grated",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil",
      "1 tsp honey",
      "1 tbsp vegetable oil",
      "Sesame seeds for garnish",
      "Red chili flakes (optional)"
    ],
    instructions: [
      "Peel tough outer layer of broccoli stems",
      "Slice stems into thin matchsticks",
      "Heat oil in wok or pan",
      "Add garlic and ginger, cook 30 seconds",
      "Add broccoli stems, stir-fry for 5-7 minutes",
      "Mix soy sauce, sesame oil, honey",
      "Pour sauce over stems",
      "Toss well, cook 2 more minutes",
      "Garnish with sesame seeds and chili flakes"
    ],
    tips: ["Stems are sweeter than florets", "Cut uniformly for even cooking", "Don't overcook - keep crunchy", "Add to fried rice or noodles"],
    substitutions: {
      "broccoli stems": "cauliflower stems work too",
      "soy sauce": "tamari for gluten-free"
    }
  }
];

// Kitchen Tips Data
const kitchenTips = [
  {
    icon: "🔪",
    title: "Knife Skills",
    description: "Keep knives sharp for safety and efficiency. A sharp knife requires less pressure and gives you better control. Sharpen regularly and use a honing steel before each use."
  },
  {
    icon: "🧂",
    title: "Salt Wisely",
    description: "Add salt in layers while cooking, not all at once. This builds flavor depth. Taste as you go and adjust. Remember, you can always add more but can't remove it."
  },
  {
    icon: "🌡️",
    title: "Temperature Control",
    description: "Let meat rest at room temperature 30 minutes before cooking for even cooking. Use a thermometer for perfect doneness. High heat for searing, low for slow cooking."
  },
  {
    icon: "🥘",
    title: "Mise en Place",
    description: "Prepare and measure all ingredients before you start cooking. This French technique ensures smooth cooking and prevents burning or overcooking while you search for ingredients."
  },
  {
    icon: "🧄",
    title: "Garlic & Ginger",
    description: "Add garlic towards the end of sautéing to prevent burning. Ginger can be added earlier. Both should be finely minced or grated for even distribution of flavor."
  },
  {
    icon: "🍳",
    title: "Pan Temperature",
    description: "Heat pan before adding oil, then heat oil before adding food. Test with a drop of water - it should sizzle and evaporate immediately when pan is ready."
  },
  {
    icon: "🥬",
    title: "Vegetable Prep",
    description: "Cut vegetables uniformly for even cooking. Wash leafy greens in cold water and spin dry. Store herbs wrapped in damp paper towel in the fridge."
  },
  {
    icon: "🍚",
    title: "Perfect Rice",
    description: "Rinse rice until water runs clear to remove excess starch. Use 1:2 ratio for white rice (1 cup rice to 2 cups water). Let it rest covered for 5 minutes after cooking."
  },
  {
    icon: "🌿",
    title: "Fresh Herbs",
    description: "Add delicate herbs (basil, cilantro, parsley) at the end of cooking. Hardy herbs (rosemary, thyme, oregano) can be added earlier. Chop just before using."
  },
  {
    icon: "🥄",
    title: "Taste & Adjust",
    description: "Always taste your food before serving. Balance flavors with acid (lemon/vinegar), salt, sweet, or heat. Small adjustments make big differences."
  },
  {
    icon: "🧊",
    title: "Food Storage",
    description: "Cool hot food to room temperature before refrigerating. Store in airtight containers. Label with date. Use FIFO method (First In, First Out)."
  },
  {
    icon: "⏱️",
    title: "Timing is Everything",
    description: "Start with ingredients that take longest to cook. Use timers for precision. Don't rush - good food takes time. Plan backwards from serving time."
  }
];
