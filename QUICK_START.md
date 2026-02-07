# Quick Start Guide (5-10 Minutes)

Welcome! Follow this guide to get everything running **locally** in 5-10 minutes.

## Prerequisites Checklist

Before you start, make sure you have:

- ✅ Java 21 installed (`java -version` in terminal)
- ✅ Maven installed OR use included `mvnw` script
- ✅ A text editor (VS Code recommended)
- ✅ A browser (Chrome, Firefox, Safari, Edge)

**Don't have Java?** Download from [java.com](https://www.oracle.com/java/technologies/downloads/) (use JDK 21)

---

## Step 1: Get Your Weather API Key (2 minutes)

1. Go to [weatherapi.com](https://www.weatherapi.com/)
2. Click **"Sign Up Free"** (takes 30 seconds, no credit card needed)
3. Verify your email
4. Log in and copy your API key (looks like: `ca892cfd99024f19897163429...`)
5. Keep it safe! You'll need it in Step 2.

---

## Step 2: Set Environment Variables (2 minutes)

Create a `.env` file in your project root:

**File location:**

```
Weather-App/
├── .env              ← CREATE THIS FILE
├── backend/
└── frontend/
```

**File contents:**

```properties
WEATHER_API_KEY=paste_your_api_key_here
WEATHER_API_URL=https://api.weatherapi.com/v1/current.json
WEATHER_API_FORECAST_URL=https://api.weatherapi.com/v1/forecast.json
```

Replace `paste_your_api_key_here` with your actual key from Step 1.

**Important:** This file is in `.gitignore` so it won't accidentally get committed. ✅

---

## Step 3: Start the Backend (2 minutes)

Open a terminal in your project folder and run:

```bash
cd backend
./mvnw spring-boot:run        # Mac/Linux
mvnw.cmd spring-boot:run      # Windows
```

**Wait for this message:**

```
Tomcat started on port(s): 8080
```

✅ Backend is running at `http://localhost:8080`

**In a NEW terminal window**, test it:

```bash
curl http://localhost:8080/api/weather?city=London
```

You should see JSON weather data!

---

## Step 4: Start the Frontend (1 minute)

Open another terminal and run:

```bash
cd frontend

# Option A: Python (most common - use this)
python -m http.server 3000

# Option B: Node.js http-server (if you have Node.js)
npx http-server -p 3000
```

✅ Frontend is running at `http://localhost:3000`

---

## Step 5: Test Everything (30 seconds)

1. **Open browser** to `http://localhost:3000`
2. **Enter a city** (e.g., "London")
3. **Select days** (e.g., "3")
4. **Click "Get Weather"**
5. You should see weather data! ✅

**If you see an error:**

- Check backend is running (Step 3)
- Check terminal for error messages
- See [Troubleshooting](#troubleshooting) below

---

## Working with Your Code

### Edit Backend

1. Edit files in `backend/src/main/java/`
2. **Save the file** - Spring Boot reloads automatically
3. Test the API: `http://localhost:8080/swagger-ui.html`

### Edit Frontend

1. Edit files in `frontend/`
2. **Save and refresh** browser (Ctrl+R or Cmd+R)
3. See changes immediately

### View API Documentation

- Open `http://localhost:8080/swagger-ui.html`
- Shows all endpoints
- Let you test them directly
- Great for debugging!

---

## Common Commands

### Stop Backend

```bash
Ctrl+C  (in the terminal running backend)
```

### Stop Frontend

```bash
Ctrl+C  (in the terminal running frontend)
```

### Rebuild Backend (if you updated dependencies)

```bash
cd backend
mvn clean package
```

### Clear Browser Cache

```bash
Ctrl+Shift+Delete  (Windows)
Cmd+Shift+Delete   (Mac)
```

---

## Troubleshooting

| Problem                               | Solution                                                                    |
| ------------------------------------- | --------------------------------------------------------------------------- |
| "Java not found"                      | Install Java 21 from [java.com](https://java.com)                           |
| Port 8080 already in use              | Close other apps using port 8080 or change port in `application.properties` |
| Port 3000 already in use              | Use `python -m http.server 4000` instead of 3000                            |
| "WEATHER_API_KEY not found"           | Create `.env` file with your API key (see Step 2)                           |
| API returns 401 error                 | Check your API key is correct in `.env`                                     |
| Frontend shows "Cannot reach backend" | Make sure backend is running on port 8080                                   |
| Changes not showing                   | Use hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)               |

---

## Next Steps

Once you're running locally, you can:

1. **Modify the code** - Try adding new features
2. **Read the full README** - For more details
3. **Deploy to the internet** - See `DEPLOYMENT_GUIDE.md`
4. **Learn best practices** - See `PROJECT_STRUCTURE.md`

---

## File Structure Quick Reference

```
Weather-App/
├── README.md                   ← Start here (full version)
├── QUICK_START.md              ← This file
├── DEPLOYMENT_GUIDE.md         ← How to deploy online
├── ENVIRONMENT_SETUP.md        ← Environment variables explained
├── PROJECT_STRUCTURE.md        ← Code organization
├── .env                        ← Your secrets (created in Step 2)
├── .env.example                ← Template only
├── .gitignore                  ← Prevents .env from being committed
│
├── backend/                    ← Java Spring Boot API
│   ├── pom.xml
│   ├── src/main/java/com/example/Weather_App/
│   │   ├── WeatherAppApplication.java     ← Main entry point
│   │   ├── controller/Controller.java     ← API endpoints
│   │   ├── service/WeatherService.java    ← Business logic
│   │   └── dto/                           ← Data objects
│   └── src/main/resources/
│       └── application.properties         ← Configuration
│
└── frontend/                   ← HTML/CSS/JavaScript
    ├── index.html              ← Main page
    ├── app.js                  ← Your JavaScript code
    └── styles.css              ← Your CSS styles
```

---

## Keyboard Shortcuts

| Action                   | Windows           | Mac                 |
| ------------------------ | ----------------- | ------------------- |
| Stop running command     | Ctrl+C            | Cmd+C               |
| Hard refresh browser     | Ctrl+Shift+R      | Cmd+Shift+R         |
| Clear browser cache      | Ctrl+Shift+Delete | Cmd+Shift+Delete    |
| Open DevTools            | F12               | F12 or Cmd+Option+I |
| Open Terminal in VS Code | Ctrl+`            | Cmd+`               |

---

## Success Checklist

- [ ] Backend running on `http://localhost:8080`
- [ ] Frontend running on `http://localhost:3000`
- [ ] Can search for a city and see weather
- [ ] Swagger docs accessible at `/swagger-ui.html`
- [ ] No errors in terminal
- [ ] No errors in browser console (F12)

---

## Getting Help

1. **Check the troubleshooting table above** (usually fixes it!)
2. **Read the detailed README.md** (has more info)
3. **Check browser console** (F12 → Console tab)
4. **Check terminal output** (shows errors clearly)
5. **Try restarting** (stop and run again)

---

## Tips for Success

- 💾 **Save files often** - Ctrl+S (Windows) or Cmd+S (Mac)
- 🔄 **Refresh browser** - After changing frontend code
- 📝 **Read error messages** - They usually tell you what's wrong
- 🔍 **Use DevTools** - F12 in browser to debug
- 📚 **Check Swagger** - To understand API endpoints

---

**You're all set! Happy coding! 🚀**

Questions? Check the full README.md or see other documentation files in the root directory.
