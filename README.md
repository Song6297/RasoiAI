# 🍽️ AI-Powered Recipe Generator

An intelligent recipe generator that transforms your available ingredients into delicious, personalized meal suggestions using Google's Gemini AI.

## ✨ Features

- **Smart Recipe Generation**: Input ingredients and get AI-powered recipe suggestions
- **Dietary Preferences**: Support for vegetarian, vegan, low-calorie, high-protein, gluten-free, and keto diets
- **Nutritional Information**: Displays calories, protein, and carbs for each recipe
- **Ingredient Substitutions**: Suggests alternatives for missing ingredients
- **Modern UI**: Beautiful, responsive design with smooth animations
- **Real-time Updates**: Dynamic ingredient tag management
- **Mobile Friendly**: Fully responsive across all devices

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for Google AI API calls)
- Google AI Studio API Key (already configured)

### Installation

1. **Clone or download** this project to your local machine

2. **Open the project**:
   - Navigate to the project folder
   - Double-click `index.html` to open in your browser
   
   OR
   
   - Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```

3. **Start using**:
   - Enter your available ingredients
   - Select dietary preferences (optional)
   - Click "Generate Recipe"
   - Enjoy your personalized recipe!

## 📖 How to Use

### Adding Ingredients

1. Type ingredient names in the input field (e.g., "tomatoes, spinach, rice")
2. Click the **Add** button or press **Enter**
3. Ingredients appear as tags below the input
4. Click the **×** on any tag to remove it

### Setting Preferences

Select any combination of dietary preferences:
- 🥗 **Vegetarian** - No meat or fish
- 🌱 **Vegan** - No animal products
- 🔥 **Low Calorie** - Reduced calorie options
- 💪 **High Protein** - Protein-rich meals
- 🌾 **Gluten Free** - No gluten-containing ingredients
- 🥑 **Keto** - Low-carb, high-fat options

### Generating Recipes

1. Add at least one ingredient
2. (Optional) Select dietary preferences
3. Click **Generate Recipe**
4. Wait for the AI to create your recipe
5. View the complete recipe with:
   - Recipe name
   - Nutritional information
   - Ingredient list
   - Step-by-step instructions
   - Suggested substitutions

## 🛠️ Technology Stack

- **HTML5** - Structure and semantics
- **CSS3** - Modern styling with animations
- **JavaScript (ES6+)** - Interactive functionality
- **Hugging Face API** - AI recipe generation (Mistral-7B)
- **Google Fonts (Inter)** - Typography

## 🔑 API Configuration

The application uses **Hugging Face's free Inference API** with the Mistral-7B model.

### Get Your Free API Key:

1. **Go to**: https://huggingface.co/settings/tokens
2. **Sign up** for a free account (no credit card required)
3. **Click**: "New token"
4. **Name it**: "Recipe Generator" 
5. **Role**: Select "read"
6. **Copy** the token (starts with `hf_`)
7. **Paste** it in `script.js` line 14:

```javascript
const HF_API_KEY = 'hf_YOUR_TOKEN_HERE'; // Replace this!
const HF_MODEL = 'mistralai/Mistral-7B-Instruct-v0.2';
```

**Benefits**:
- ✅ Completely FREE forever
- ✅ No credit card required
- ✅ Good rate limits for personal use
- ✅ Powerful AI model (Mistral-7B)

## 📁 Project Structure

```
Project Compete/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── script.js           # JavaScript logic and API integration
└── README.md           # Documentation (this file)
```

## 🎨 Features Breakdown

### Ingredient Management
- Add multiple ingredients at once (comma-separated)
- Visual tag system for easy management
- Remove ingredients with one click
- Duplicate prevention

### AI Integration
- Structured prompts for consistent results
- JSON response parsing
- Fallback rendering for non-JSON responses
- Error handling and user feedback

### UI/UX
- Gradient background design
- Card-based layout
- Smooth animations and transitions
- Loading states with spinner
- Responsive grid system
- Hover effects and visual feedback

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)

## 🐛 Troubleshooting

### Recipe not generating?
- Check your internet connection
- Ensure at least one ingredient is added
- Check browser console for errors
- Verify API key is valid

### Styling issues?
- Clear browser cache
- Ensure all files are in the same directory
- Check that `style.css` is linked correctly

### JavaScript errors?
- Open browser DevTools (F12)
- Check Console tab for error messages
- Ensure `script.js` is loaded correctly

## 🔒 Security Notes

- API key is exposed in client-side code (for demo purposes)
- For production, implement:
  - Backend proxy for API calls
  - Environment variables for sensitive data
  - Rate limiting
  - Input sanitization (already implemented with `escapeHtml`)

## 📝 Example Usage

**Input:**
```
Ingredients: tomatoes, spinach, rice
Preferences: Vegetarian, Low Calorie
```

**Output:**
```
Recipe: Spinach & Tomato Rice Bowl
Calories: 450 kcal
Protein: 12g
Carbs: 70g

+ Complete ingredient list
+ Step-by-step instructions
+ Substitution suggestions
```

## 🎯 Future Enhancements

- [ ] Save favorite recipes
- [ ] Share recipes via link
- [ ] Print recipe functionality
- [ ] Ingredient quantity suggestions
- [ ] Cooking time estimates
- [ ] Difficulty level indicators
- [ ] Recipe images (AI-generated)
- [ ] Multiple recipe suggestions
- [ ] Meal planning features
- [ ] Shopping list generation

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📧 Support

For issues or questions, please check the troubleshooting section or open an issue in the project repository.

---

**Made with ❤️ using Google AI Studio | Reduce food waste, eat healthier 🌍**
