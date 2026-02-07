# Environment Variables Setup Guide

## Overview

Environment variables are configuration settings that your application reads at runtime. They allow you to:

- Keep sensitive information (like API keys) out of your code
- Use different configurations for development, testing, and production
- Never accidentally commit secrets to GitHub

## What Are Environment Variables?

Think of them as "hidden settings" that your application reads when it starts. For example:

- Your application asks: "What is the WEATHER_API_KEY?"
- The system responds with your actual key (which isn't in any file)

## Setting Up for Local Development

### Step 1: Create a `.env` File

In the root directory of your project (same level as `backend/` and `frontend/`), create a new file named `.env`:

```
Weather-App/
├── backend/
├── frontend/
└── .env          ← Create this file HERE
```

### Step 2: Add Your Configuration

Copy this into your `.env` file:

```properties
WEATHER_API_KEY=your_actual_api_key_here
WEATHER_API_URL=https://api.weatherapi.com/v1/current.json
WEATHER_API_FORECAST_URL=https://api.weatherapi.com/v1/forecast.json
SERVER_PORT=8080
```

Replace `your_actual_api_key_here` with your real WeatherAPI.com key.

### Step 3: Get Your WeatherAPI.com API Key

This is completely FREE and takes 2 minutes:

1. Go to [weatherapi.com](https://www.weatherapi.com/)
2. Click **"Sign Up Free"**
3. Enter your email and create a password
4. **No credit card needed!** The free tier is generous:
   - 1 million API calls per month
   - Current weather + 10-day forecast
   - Plenty for a personal project

5. Log in and go to your dashboard
6. Copy your API key (looks like: `ca892cfd99024f19897163429...`)
7. Paste it in your `.env` file

### Step 4: Important - Don't Commit `.env` to Git!

The `.gitignore` file already prevents this, but remember:

```bash
# ✅ DO THIS
git status  # .env should NOT appear in the list

# ❌ DON'T DO THIS
git add .env
git commit -m "Added API key"  # NEVER commit .env!
```

### Step 5: How Backend Reads These Variables

The backend reads from `.env` using Spring Boot's `application.properties`:

**`backend/src/main/resources/application.properties`:**

```properties
weather.api.key=${WEATHER_API_KEY}
weather.api.url=${WEATHER_API_URL:https://api.weatherapi.com/v1/current.json}
weather.api.forecast.url=${WEATHER_API_FORECAST_URL:https://api.weatherapi.com/v1/forecast.json}
```

The `${...}` syntax means: "Read from environment variable or use default if not found"

---

## Different Ways to Set Environment Variables

### Method 1: `.env` File (⭐ Recommended for local development)

**Pros:**

- Easiest for beginners
- Safe (in `.gitignore`)
- All settings in one place

**Cons:**

- Requires a library to read `.env` in Spring Boot (but can add easily)

**How to enable:**
Add this dependency to `backend/pom.xml`:

```xml
<dependency>
    <groupId>io.github.cdimascio</groupId>
    <artifactId>dotenv-java</artifactId>
    <version>3.0.0</version>
</dependency>
```

Then in `WeatherAppApplication.java`:

```java
import io.github.cdimascio.dotenv.Dotenv;

@SpringBootApplication
public class WeatherAppApplication {
    static {
        Dotenv dotenv = Dotenv.configure().ignoreIfMissing().load();
        dotenv.entries().forEach(entry ->
            System.setProperty(entry.getKey(), entry.getValue())
        );
    }

    public static void main(String[] args) {
        SpringApplication.run(WeatherAppApplication.class, args);
    }
}
```

### Method 2: System Environment Variables

**Windows (Command Prompt):**

```cmd
setx WEATHER_API_KEY "your_key_here"
setx WEATHER_API_URL "https://api.weatherapi.com/v1/current.json"
```

**Windows (PowerShell):**

```powershell
$env:WEATHER_API_KEY = "your_key_here"
$env:WEATHER_API_URL = "https://api.weatherapi.com/v1/current.json"
```

**Mac/Linux (Bash):**

```bash
export WEATHER_API_KEY="your_key_here"
export WEATHER_API_URL="https://api.weatherapi.com/v1/current.json"
```

**Windows (Permanent - Environment Variables Settings):**

1. Press `Win + X` → "System"
2. Click "Advanced system settings"
3. Click "Environment Variables"
4. Under "User variables" → "New..."
5. Variable name: `WEATHER_API_KEY`
6. Variable value: `your_key_here`
7. Click OK and restart your IDE/terminal

**Pros:**

- Works without `.env` file
- More secure for production

**Cons:**

- Harder to manage multiple variables
- Different process for each OS

### Method 3: Direct in `application.properties` (❌ NOT FOR PRODUCTION!)

**Only for testing locally:**

Edit `backend/src/main/resources/application.properties`:

```properties
weather.api.key=ca892cfd99024f19897163429260402
weather.api.url=https://api.weatherapi.com/v1/current.json
Weather.api.forecast.url=https://api.weatherapi.com/v1/forecast.json
```

**⚠️ WARNING:** This will commit your key to GitHub! Only for testing!

---

## For Production/Deployment

Each hosting platform handles environment variables differently:

### Render.com

1. Go to your project dashboard
2. Click "Environment" in the left menu
3. Click "Add Environment Variable"
4. Add each variable:
   - Key: `WEATHER_API_KEY`
   - Value: `your_actual_key`
5. Click "save"

### Railway.app

1. Go to your project
2. Click on the service (backend)
3. Click "Variables" tab
4. Add variables in the form

### GitHub Pages (for frontend)

- Frontend typically doesn't need API keys
- It calls your backend, which has the keys

### Vercel / Netlify

1. Go to Project Settings
2. Find "Environment Variables" section
3. Add your variables
4. Redeploy

---

## Security Best Practices

| ✅ DO                                 | ❌ DON'T                        |
| ------------------------------------- | ------------------------------- |
| Use environment variables for secrets | Hardcode keys in source code    |
| Add `.env` to `.gitignore`            | Commit `.env` to Git            |
| Use different keys for dev/production | Share production keys with team |
| Rotate keys regularly                 | Use same key for months         |
| Use strong API keys                   | Use predictable/simple keys     |
| Limit API key permissions             | Give keys full access           |

---

## Checking if Variables Are Set

### For Backend - Check logs:

```
Started WeatherAppApplication in X seconds
Tomcat started on port(s): 8080 (http)
```

If backend starts, variables are loaded!

### For Backend - Test the API:

```bash
curl http://localhost:8080/api/weather?city=London
```

If you get weather data, API key is working!

### Check Variable Value (Debugging):

**In Java (temporary, for testing only):**

```java
String apiKey = System.getenv("WEATHER_API_KEY");
System.out.println("API Key first 10 chars: " + apiKey.substring(0, 10));
```

---

## Troubleshooting Environment Variables

| Problem                                  | Solution                                              |
| ---------------------------------------- | ----------------------------------------------------- |
| "API key not found" or 401 error         | Check `.env` file exists and has correct key          |
| Changes not reflected                    | Restart the backend after editing `.env`              |
| "Cannot find variable X"                 | Check variable name exactly matches (case-sensitive)  |
| Works locally but not on deployed server | Make sure hosting platform has variables set          |
| API returns "Invalid key"                | Check the key is correct and active on WeatherAPI.com |

---

## File Structure After Setup

```
Weather-App/
├── .env                    ← Contains your secret keys (git-ignored)
├── .env.example            ← Template for others (committed to Git)
├── .gitignore              ← Prevents .env from being committed
├── README.md
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── pom.xml
└── frontend/
    ├── index.html
    ├── app.js
    └── styles.css
```

---

## Next Steps

1. ✅ Create `.env` file
2. ✅ Get API key from WeatherAPI.com
3. ✅ Add key to `.env`
4. ✅ Run backend: `./mvnw spring-boot:run`
5. ✅ Test: Visit `http://localhost:8080/api/weather?city=London`
6. ✅ When pushing to GitHub:
   - Check `.env` is in `.gitignore`
   - Commit `.env.example` instead
   - Others will copy `.env.example` → `.env` and add their keys

---

**Remember:** Environment variables are your friend! They keep your secrets safe while making your app flexible for different environments. 🔐
