# Deployment & Hosting Guide

This guide explains how to host your Weather App on the internet so anyone can use it.

## Overview

Your app has two parts that need different hosting:

| Part         | Type            | Used For          | Hosting Options               |
| ------------ | --------------- | ----------------- | ----------------------------- |
| **Backend**  | Spring Boot API | RESTful endpoints | Render, Railway, Heroku, AWS  |
| **Frontend** | HTML/CSS/JS     | User interface    | GitHub Pages, Netlify, Vercel |

---

## Quick Start - 5 Minute Setup

Choose **ONE** hosting option for backend and **ONE** for frontend:

### Easiest Combination (Completely Free)

- **Backend:** Render.com
- **Frontend:** GitHub Pages

---

## PART 1: DEPLOYING BACKEND

### Option 1: Render.com ⭐ (RECOMMENDED FOR BEGINNERS)

**Why Render?** Free tier, simple interface, works great for small projects.

**Step-by-Step:**

#### 1. Sign Up

- Go to [render.com](https://render.com)
- Click "Sign Up"
- Use GitHub account for easier login

#### 2. Connect GitHub Repository

- Click "New +" button
- Select "Web Service"
- Choose "Connect a repository"
- Search and select your `Weather-App` repository
- Click "Connect"

#### 3. Configure the Service

Set these values:

| Setting            | Value                             |
| ------------------ | --------------------------------- |
| **Name**           | `weather-app-backend` (no spaces) |
| **Environment**    | `Docker`                          |
| **Region**         | `Oregon` (closest to you is fine) |
| **Branch**         | `main`                            |
| **Root Directory** | `backend`                         |

#### 4. Build & Start Commands

In the "Build Command" field:

```bash
mvn clean package
```

In the "Start Command" field:

```bash
java -jar target/Weather-App-0.0.1-SNAPSHOT.jar
```

#### 5. Add Environment Variables

Click "Advanced" → "Add Environment Variable"

Add these:

```
WEATHER_API_KEY = your_actual_api_key_here
WEATHER_API_URL = https://api.weatherapi.com/v1/current.json
WEATHER_API_FORECAST_URL = https://api.weatherapi.com/v1/forecast.json
PORT = 10000
```

(For Render, use `PORT=10000` - it's required)

#### 6. Deploy

Click "Create Web Service" and wait 2-5 minutes.

You'll see a green checkmark when deployed ✅

Your backend URL will be: `https://weather-app-backend.onrender.com`

#### 7. Test Your Backend

Visit in browser:

```
https://weather-app-backend.onrender.com/api/weather?city=London
```

You should see JSON weather data!

#### 8. Access Swagger Documentation

Visit:

```
https://weather-app-backend.onrender.com/swagger-ui.html
```

---

### Option 2: Railway.app (Good Alternative)

**Why Railway?** Generous free tier, very beginner-friendly.

**Step-by-Step:**

#### 1. Sign Up

- Go to [railway.app](https://railway.app)
- Click "Start Project"
- Connect GitHub
- Authorize railway-app

#### 2. Create New Project

- Click "Create a new project"
- Select "Deploy from GitHub repo"
- Choose your `Weather-App` repository

#### 3. Configure

- Select source: `main` branch
- Select path: `backend/`

#### 4. Set Build Command

In project settings:

```
mvn clean package
```

#### 5. Set Environment Variables

Go to "Project" → "Variables":

```
WEATHER_API_KEY=your_api_key_here
WEATHER_API_URL=https://api.weatherapi.com/v1/current.json
WEATHER_API_FORECAST_URL=https://api.weatherapi.com/v1/forecast.json
```

#### 6. Deploy

Click "Deploy" and wait for confirmation.

Your URL will be shown in the dashboard.

#### 7. Test

Visit: `https://your-app-url.up.railway.app/api/weather?city=London`

---

### Option 3: Heroku (More Complex, Considered Legacy)

Heroku removed free plans. Only use if you want to pay or have specific reasons.

---

### Option 4: AWS / Google Cloud / Azure (Professional)

For production apps with guaranteed uptime. More complex setup.

---

## PART 2: DEPLOYING FRONTEND

Your frontend needs to know where your backend is!

### Before Deploying Frontend

Edit `frontend/app.js`:

Find this line:

```javascript
const API_BASE_URL = "http://localhost:8080";
```

Replace with your deployed backend URL:

```javascript
const API_BASE_URL = "https://weather-app-backend.onrender.com";
```

Save the file and commit to GitHub:

```bash
git add frontend/app.js
git commit -m "Update API URL for production"
git push
```

---

### Option 1: GitHub Pages ⭐ (FREE & EASIEST)

**Why GitHub Pages?**

- Completely free
- No setup beyond GitHub
- Automatic deployment on every push
- Perfect for static sites (HTML/CSS/JS)

**Step-by-Step:**

#### 1. Go to Repository Settings

- On GitHub, go to your repository
- Click "Settings" tab
- Click "Pages" in left menu

#### 2. Enable GitHub Pages

```
Source: Deploy from a branch
Branch: main
Folder: /frontend
```

#### 3. Save

Click "Save"

GitHub will build and deploy your frontend in 1-2 minutes.

#### 4. Access Your Site

Your URL will be shown under "Your site is published at:"

Typically: `https://your-username.github.io/Weather-App/`

#### 5. Make Changes

Every time you push to GitHub:

```bash
git add .
git commit -m "Update weather app"
git push
```

Your site will automatically update within 2 minutes!

#### Troubleshooting GitHub Pages

**Page shows 404**

- Make sure `frontend/index.html` exists
- Check folder path is correct `/frontend`
- Clear browser cache and refresh

**Assets not loading (CSS/JS broken)**

- If your site has path issues, add to `frontend/index.html`:
  ```html
  <base href="/Weather-App/" />
  ```
  (Replace `Weather-App` with your repo name)

**Pending deployment**

- Check Actions tab to see build status
- Wait 2-5 minutes for completion

---

### Option 2: Netlify (Alternative - Also FREE)

**Why Netlify?** Fast, great interface, automatic deployments.

**Step-by-Step:**

#### 1. Sign Up

- Go to [netlify.com](https://netlify.com)
- Click "Sign up"
- Connect GitHub

#### 2. Create Site

- Click "New site from Git"
- Select your repository
- Choose branch: `main`

#### 3. Build Settings

```
Build command: (leave empty - just static files)
Publish directory: frontend
```

#### 4. Deploy

Click "Deploy site"

Wait 1-2 minutes for deployment.

Your URL will appear at the top (something like: `competent-einstein-abc123.netlify.app`)

#### 5. Custom Domain (Optional)

- Click "Domain settings"
- Add your custom domain if you have one

---

### Option 3: Vercel (Alternative - Also FREE)

Similar to Netlify, made by Next.js team.

1. Go to [vercel.com](https://vercel.com)
2. Import GitHub project
3. Set root directory: `frontend`
4. Deploy!

---

## FULL DEPLOYMENT CHECKLIST

### Backend Deployed

- [ ] Render/Railway/etc shows green checkmark
- [ ] Can visit backend URL in browser
- [ ] Can access Swagger docs: `https://your-backend-url.com/swagger-ui.html`
- [ ] API returns weather data: `https://your-backend-url.com/api/weather?city=London`
- [ ] Environment variables are set (API key works)

### Frontend Deployed

- [ ] Frontend URL loads without errors
- [ ] Frontend shows the search form
- [ ] Can enter a city and click search

### Integration Test

- [ ] Open frontend in browser
- [ ] Open DevTools (F12)
- [ ] Go to Network tab
- [ ] Enter a city and search
- [ ] Look for API request to your backend
- [ ] Should see 200 response with weather JSON
- [ ] Weather data should display on page

### Code Quality

- [ ] `.gitignore` prevents `.env` from being committed
- [ ] No API keys in code (only in environment variables)
- [ ] README.md explains how to run the project
- [ ] `.env.example` shows example variables
- [ ] Both backend and frontend folders are clean

---

## Understanding Your Deployment URLs

### Example Setup (After Following These Steps)

**Backend (Render.com):**

```
https://weather-app-backend.onrender.com
├── /api/weather?city=London        → Returns current weather
├── /api/weather/forecast?city=London&days=5  → Returns forecast
└── /swagger-ui.html                 → API documentation
```

**Frontend (GitHub Pages):**

```
https://your-username.github.io/Weather-App/
└── Calls backend at https://weather-app-backend.onrender.com
```

**Flow when user visits your site:**

1. User opens GitHub Pages URL (frontend)
2. Browser loads HTML/CSS/JS from GitHub
3. User enters city name and clicks search
4. JavaScript calls your Render backend
5. Backend calls WeatherAPI.com (using your API key)
6. Backend returns data to frontend
7. Frontend displays weather to user

---

## How to Update Your App

### Change Backend Code

```bash
git add backend/
git commit -m "Fixed bug in weather service"
git push
```

Render will automatically:

1. See the push to GitHub
2. Run `mvn clean package`
3. Start new backend with your code
4. Your backend URL shows new version (usually 1-2 minutes)

### Change Frontend Code

```bash
git add frontend/
git commit -m "Improved UI"
git push
```

GitHub/Netlify will automatically:

1. See the push
2. Deploy new HTML/CSS/JS
3. Your frontend shows the new version (usually 30 seconds - 2 minutes)

---

## Cost Estimate

| Component                   | Free Tier               | Cost                             |
| --------------------------- | ----------------------- | -------------------------------- |
| **Backend (Render)**        | Yes\*                   | $0/month\* ($7 if want no sleep) |
| **Frontend (GitHub Pages)** | Yes                     | $0/month                         |
| **WeatherAPI.com**          | Yes (1M requests/month) | $0/month                         |
| **Total**                   | **Yes**                 | **$0/month**                     |

**Render free tier Note:** Backend sleeps after 15 minutes of inactivity. First request wakes it (takes ~1 second).

---

## Scaling Up Later

If your app becomes popular:

### Backend

- **More traffic?** Upgrade Render plan ($7-$12/month)
- **Need database?** Add PostgreSQL ($9/month with Render)
- **Need reliability?** Move to AWS/GCP ($1-50+/month depending on usage)

### Frontend

- **More traffic?** GitHub Pages/Netlify scale automatically (free)
- **Custom domain?** $12/year (Namecheap/GoDaddy)

---

## Security Checklist

- [ ] API keys are in `.env` (not in code)
- [ ] `.env` is in `.gitignore`
- [ ] `.env.example` exists (template without secrets)
- [ ] Production has environment variables set
- [ ] No credentials in logs or error messages
- [ ] HTTPS is used (all hosting options provide it free)

---

## Troubleshooting Deployment

### Backend Issues

**"Build failed"**

- Check backend/pom.xml syntax
- Ensure Java version matches (need 21)
- Check logs for specific errors
- Try building locally first: `mvn clean package`

**"Port already in use"**

- Your app tries to use a port another service uses
- Render/Railway assign their own port, should work fine

**"API key not found" on production**

- Environment variables not set in hosting platform
- Check Render/Railway dashboard for variables
- Test: `curl https://your-url/api/weather?city=London`

**"Cannot connect to WeatherAPI.com"**

- Hosting provider may block certain IPs
- Try different provider, or contact hosting support
- Usually not an issue with major providers

### Frontend Issues

**"404 Not Found" on GitHub Pages**

- Check folder path is correct: `/frontend`
- Verify `index.html` exists in frontend folder
- Try force refresh: Ctrl+Shift+R

**"API calls failing" (Network tab shows errors)**

- Frontend URL and backend URL must match in code
- Edit `frontend/app.js` `API_BASE_URL`
- Check backend URL is correct and accessible
- Check for CORS errors in console

**"Assets not loading" (CSS/images broken)**

- If using GitHub Pages, may need `<base>` tag
- Check console for 404 errors on assets
- Ensure all files are in `frontend/` folder

### General

**Want to see logs?**

- Render: Dashboard → "Logs" tab
- Railway: Click service → "Logs" tab
- GitHub Pages: Settings → Pages → "View deployment details"

---

## Next Steps After Deployment

1. ✅ Share link with friends: `https://your-username.github.io/Weather-App/`
2. ✅ Add to portfolio / resume
3. ✅ Create GitHub issues for improvements
4. ✅ Add more features:
   - Search history
   - Favorite cities
   - Weather alerts
   - Dark mode

---

**Congratulations on deploying your first full-stack application! 🚀**

For questions, check the main README.md or review the specific hosting platform's documentation.
