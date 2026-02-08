# 🔑 API Key Setup Guide - MUST READ!

## ⚠️ IMPORTANT: You MUST Get Your Own API Key!

The application **will not work** without a valid OpenWeatherMap API key. Follow these simple steps:

---

## 📝 Step-by-Step Guide (5 Minutes)

### Step 1: Create OpenWeatherMap Account

1. Go to: **https://openweathermap.org/**
2. Click **"Sign Up"** (top right corner)
3. Fill in the registration form:
   - Email address
   - Username
   - Password
4. Click **"Create Account"**

### Step 2: Verify Your Email

1. Check your email inbox
2. Open the verification email from OpenWeatherMap
3. Click the verification link
4. Your account is now active!

### Step 3: Get Your API Key

1. Log in to your OpenWeatherMap account
2. Go to: **https://home.openweathermap.org/api_keys**
3. You'll see a default API key already created
4. **Copy this API key** (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

### Step 4: Add API Key to Your Project

#### Option A: Using .env File (Recommended)

1. Open the `.env` file in the project root
2. Replace `YOUR_API_KEY_HERE` with your actual API key:

```env
REACT_APP_WEATHER_API_KEY=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6
```

3. Save the file
4. **Restart the development server** (Stop with Ctrl+C, then run `npm start` again)

#### Option B: Direct in Code

1. Open `src/api/OpenWeatherService.js`
2. Find line 5:
```javascript
const WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'YOUR_API_KEY_HERE';
```

3. Replace `YOUR_API_KEY_HERE` with your actual API key:
```javascript
const WEATHER_API_KEY = process.env.REACT_APP_WEATHER_API_KEY || 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
```

4. Save the file

### Step 5: Wait for Activation (Important!)

⏱️ **Your API key takes 10-15 minutes to activate after creation!**

- If you get an error immediately after creating the key, **wait 10-15 minutes**
- Have a coffee ☕
- Then try again

---

## ✅ Verify It's Working

### Test Your API Key

Run this command in terminal (replace with your key):

```bash
curl "https://api.openweathermap.org/data/2.5/weather?lat=19.0760&lon=72.8777&appid=YOUR_API_KEY&units=metric"
```

**Success Response:**
```json
{
  "coord": {"lon": 72.8777, "lat": 19.076},
  "weather": [{"id": 800, "main": "Clear", "description": "clear sky"}],
  "main": {"temp": 28.5, "humidity": 65},
  ...
}
```

**Error Response (Key not activated yet):**
```json
{
  "cod": 401,
  "message": "Invalid API key"
}
```
👉 Wait 10 more minutes and try again!

---

## 🚨 Common Errors & Solutions

### Error 1: "Invalid API Key"
**Cause:** API key not activated yet or wrong key  
**Solution:** 
- Wait 10-15 minutes after creating account
- Double-check you copied the entire key
- No spaces before/after the key

### Error 2: "API Rate Limit Exceeded"
**Cause:** Too many requests (Free plan: 60 calls/minute)  
**Solution:**
- Wait 1 minute
- Get a new API key
- Upgrade to paid plan (if needed)

### Error 3: "API Key not configured"
**Cause:** You didn't add your API key  
**Solution:**
- Follow Step 4 above
- Make sure to restart the server after adding key

### Error 4: "Network Error"
**Cause:** No internet connection  
**Solution:**
- Check your internet connection
- Try accessing openweathermap.org in browser

---

## 📊 API Key Limits (Free Plan)

| Feature | Free Plan |
|---------|-----------|
| Calls per minute | 60 |
| Calls per day | 1,000 |
| Calls per month | 1,000,000 |
| Current weather | ✅ Yes |
| 5-day forecast | ✅ Yes |
| Historical data | ❌ No |
| Cost | **FREE** |

**For this project, the free plan is MORE than enough!**

---

## 🔒 Security Best Practices

### DO ✅
- Store API key in `.env` file
- Add `.env` to `.gitignore`
- Use environment variables in production
- Keep your key private

### DON'T ❌
- Share your API key publicly
- Commit API key to GitHub
- Hardcode API key in production
- Use someone else's key

---

## 🎓 For Students/Project Submission

### If Submitting to GitHub:

1. **Never commit your actual API key!**
2. Use `.env.example` with placeholder:
```env
REACT_APP_WEATHER_API_KEY=YOUR_API_KEY_HERE
```

3. Add instructions in README:
```markdown
## Setup
1. Get API key from openweathermap.org
2. Copy .env.example to .env
3. Add your API key to .env
4. Run npm start
```

### For Demo/Presentation:

1. Have your API key ready
2. Show the setup process
3. Explain why API key is needed
4. Demonstrate the working app

---

## 🆘 Still Having Issues?

### Checklist:
- [ ] Created OpenWeatherMap account
- [ ] Verified email
- [ ] Copied API key correctly
- [ ] Added key to .env or OpenWeatherService.js
- [ ] Waited 10-15 minutes for activation
- [ ] Restarted development server
- [ ] Checked internet connection

### Debug Steps:

1. **Check if key is loaded:**
```javascript
// Add this in src/api/OpenWeatherService.js after line 5
console.log('API Key:', WEATHER_API_KEY);
```

2. **Check browser console:**
- Open browser (F12)
- Go to Console tab
- Look for error messages

3. **Test API directly:**
- Open browser
- Go to: `https://api.openweathermap.org/data/2.5/weather?lat=19.0760&lon=72.8777&appid=YOUR_KEY&units=metric`
- Replace YOUR_KEY with your actual key

---

## 📞 Need More Help?

### Resources:
- OpenWeatherMap Docs: https://openweathermap.org/api
- API Key FAQ: https://openweathermap.org/faq
- Support: https://openweathermap.org/support

### Quick Links:
- Sign Up: https://openweathermap.org/users/sign_up
- API Keys: https://home.openweathermap.org/api_keys
- Pricing: https://openweathermap.org/price

---

## 🎉 Success!

Once your API key is working, you'll see:
- ✅ Weather data loads for Indian cities
- ✅ No error messages
- ✅ Temperature, humidity, wind speed displayed
- ✅ 5-day forecast visible
- ✅ Weather alerts showing

**Enjoy your weather app! 🌦️**

---

## 💡 Pro Tips

1. **Save your API key** somewhere safe (password manager)
2. **Create multiple keys** for different projects
3. **Monitor usage** at https://home.openweathermap.org/statistics
4. **Upgrade if needed** (but free plan is usually enough)
5. **Read the docs** to learn about more features

---

**Remember: Getting your own API key is FREE and takes only 5 minutes! 🚀**
