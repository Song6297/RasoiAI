# 🔧 Troubleshooting Guide

## Common Errors & Solutions

### ❌ "API error 404: Not Found"

**Causes:**
1. Model is not available or restricted
2. Wrong model name
3. API token doesn't have access

**Solutions:**
✅ **I've already fixed this!** The code now uses `Meta-Llama-3-8B-Instruct` which is more reliable.

Just **refresh your browser** (F5) and try again!

---

### ⏳ "Model is loading. Please wait 20 seconds and try again."

**What this means:**
- Hugging Face models "sleep" when not used
- First request wakes them up (takes ~20 seconds)

**Solution:**
1. Wait 20-30 seconds
2. Click "Generate Recipe" again
3. Should work the second time!

---

### 🔑 "Unauthorized" or "Invalid token"

**Causes:**
- Wrong API key
- Token expired
- Token doesn't have "read" permission

**Solutions:**
1. Go to: https://huggingface.co/settings/tokens
2. Create new token with **"Read"** role
3. Copy the token (starts with `hf_`)
4. Replace in `script.js` line 227

---

### 🚫 "Model requires a Pro subscription"

**Solution:**
Try these FREE alternative models (change line 228 in script.js):

```javascript
// Option 1: GPT-2 (Always free, smaller)
const HF_MODEL = 'gpt2';

// Option 2: FLAN-T5 (Good for instructions)
const HF_MODEL = 'google/flan-t5-large';

// Option 3: Mistral (If available)
const HF_MODEL = 'mistralai/Mistral-7B-Instruct-v0.1';
```

---

### 💡 Best Practices

**For Best Results:**

1. **First time using?**
   - Wait 30 seconds after first click
   - Model needs to "wake up"

2. **Getting errors?**
   - Check browser console (F12)
   - Look for specific error messages
   - Try a different model

3. **Slow responses?**
   - Normal for free tier
   - Can take 10-30 seconds
   - Be patient!

---

### 🎯 Quick Test

**To verify your setup works:**

1. Open `index.html` in browser
2. Add ingredients: `tomatoes, rice, chicken`
3. Click "Generate Recipe"
4. Wait 20-30 seconds (first time)
5. If you see "Model is loading" - wait and try again
6. Should work on second attempt!

---

### 📞 Still Having Issues?

**Check these:**

✅ API key is correct in script.js (line 227)
✅ Token has "Read" permission
✅ Browser has internet connection
✅ No browser extensions blocking requests
✅ Tried waiting 30 seconds and clicking again

**Alternative: Use Recipe Library**
- Scroll down to "Ready-to-Make Recipes"
- Click any recipe card
- Works without API!

---

## 🆓 100% Free Models (No Subscription Needed)

If Meta-Llama doesn't work, try these in order:

### 1. GPT-2 (Most Reliable)
```javascript
const HF_MODEL = 'gpt2';
```
- ✅ Always available
- ✅ Very fast
- ⚠️ Shorter responses

### 2. FLAN-T5
```javascript
const HF_MODEL = 'google/flan-t5-base';
```
- ✅ Good for instructions
- ✅ Free tier friendly

### 3. DistilGPT-2
```javascript
const HF_MODEL = 'distilgpt2';
```
- ✅ Faster than GPT-2
- ✅ Always free

---

**Remember:** The Recipe Library and Waste Management sections work WITHOUT any API! 🎉
