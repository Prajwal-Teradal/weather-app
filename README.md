# Weather App

A weather forecasting application with a Spring Boot REST API backend and a vanilla JavaScript frontend.

## 📋 Table of Contents

- [About the Project](#about-the-project)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Environment Variables](#environment-variables)
- [Hosting & Deployment](#hosting--deployment)
- [Troubleshooting](#troubleshooting)

---

## About the Project

This Weather App allows users to:

- Search for any city's current weather
- Get a forecast for 1-14 days ahead
- View detailed weather information including temperature, humidity, wind speed, and more
- See weather conditions with icons

The application fetches data from the **WeatherAPI.com** service.

---

## Tech Stack

### Backend

- **Java 21**
- **Spring Boot 3.5.10** - Framework for building REST APIs
- **Spring Web** - For HTTP request handling
- **Maven** - Dependency management
- **Springdoc OpenAPI (Swagger)** - API documentation
- **REST API** - API architecture

### Frontend

- **HTML5** - Markup
- **CSS3** - Styling
- **Vanilla JavaScript** - No framework (lightweight, easy to understand)
- **Fetch API** - For calling backend endpoints

### External Service

- **WeatherAPI.com** - Free weather data API

---

## Project Structure

```
Weather-App/
├── backend/                          # Spring Boot REST API
│   ├── pom.xml                       # Maven configuration
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/Weather_App/
│   │   │   │   ├── WeatherAppApplication.java     # Main entry point
│   │   │   │   ├── controller/
│   │   │   │   │   └── Controller.java             # API endpoints
│   │   │   │   ├── service/
│   │   │   │   │   └── WeatherService.java         # Business logic
│   │   │   │   └── dto/                            # Data objects
│   │   │   └── resources/
│   │   │       └── application.properties          # Configuration
│   │   └── test/                                   # Unit tests
│   └── target/                       # Compiled output (auto-generated)
│
├── frontend/                         # HTML/CSS/JavaScript frontend
│   ├── index.html                    # Main page
│   ├── app.js                        # JavaScript logic
│   └── styles.css                    # Styling
│
├── README.md                         # This file
├── .gitignore                        # Files to ignore in Git
└── .env.example                      # Example environment variables
```

---

## Prerequisites

Before running this project, make sure you have:

1. **Java 21** or higher
   - Download from [oracle.com](https://www.oracle.com/java/technologies/downloads/) or use [OpenJDK](https://openjdk.org/)
   - Verify: `java -version`

2. **Maven 3.6+**
   - Download from [maven.apache.org](https://maven.apache.org/download.cgi)
   - Verify: `mvn --version`
   - OR use the included `mvnw` script (no separate installation needed)

3. **Node.js & npm** (optional, for running frontend with a development server)
   - Download from [nodejs.org](https://nodejs.org/)
   - Not required if you simply open `frontend/index.html` in a browser

4. **WeatherAPI.com API Key** (FREE)
   - Sign up at [weatherapi.com](https://www.weatherapi.com/)
   - Get your free API key (no credit card needed for free tier)

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Weather-App.git
cd Weather-App
```

### 2. Get a WeatherAPI.com API Key

1. Go to [weatherapi.com](https://www.weatherapi.com/)
2. Sign up for a free account
3. Copy your API key from the dashboard
4. Keep it safe (don't commit it to Git!)

### 3. Configure Environment Variables

**Option A: Using `.env` file (Recommended for local development)**

Create a `.env` file at the root of the project:

```properties
WEATHER_API_KEY=your_api_key_here
WEATHER_API_URL=https://api.weatherapi.com/v1/current.json
WEATHER_API_FORECAST_URL=https://api.weatherapi.com/v1/forecast.json
```

> **Never commit `.env` to Git!** It's in `.gitignore` by default.

**Option B: Using System Environment Variables (Alternative)**

Set these as system environment variables before running:

```bash
# On Windows (Command Prompt)
set WEATHER_API_KEY=your_api_key_here

# On Windows (PowerShell)
$env:WEATHER_API_KEY="your_api_key_here"

# On Mac/Linux
export WEATHER_API_KEY=your_api_key_here
```

**Option C: In `application.properties` (Development only)**

Edit `backend/src/main/resources/application.properties`:

```properties
weather.api.key=${WEATHER_API_KEY:fallback_key}
weather.api.url=https://api.weatherapi.com/v1/current.json
weather.api.forecast.url=https://api.weatherapi.com/v1/forecast.json
```

This reads from environment variable, with a fallback if not set.

---

### 4. Running the Backend

#### Option A: Using Maven Wrapper (Easiest - No installation needed)

```bash
cd backend
./mvnw spring-boot:run        # Mac/Linux
mvnw.cmd spring-boot:run      # Windows
```

The backend will start at: **http://localhost:8080**

#### Option B: Using Maven (if installed globally)

```bash
cd backend
mvn spring-boot:run
```

#### Option C: Build & Run JAR

```bash
cd backend
mvn clean package
java -jar target/Weather-App-0.0.1-SNAPSHOT.jar
```

**Expected output:**

```
Started WeatherAppApplication in X seconds
Tomcat started on port(s): 8080
```

---

### 5. Running the Frontend

#### Option A: Simple - Open in Browser (No server needed)

1. Navigate to `frontend/` folder
2. Open `index.html` in your browser
3. The frontend will call `http://localhost:8080` for API requests

#### Option B: Using Python Simple Server (Recommended)

```bash
cd frontend

# Python 3
python -m http.server 3000

# Python 2
python -m SimpleHTTPServer 3000
```

Open browser to: **http://localhost:3000**

#### Option C: Using Node.js http-server

```bash
npm install -g http-server
cd frontend
http-server -p 3000
```

---

### 6. Testing the Application

Once both backend and frontend are running:

1. **Frontend**: Open `http://localhost:3000` (or `http://localhost:8080/frontend/` if using backend port)
2. Enter a city name (e.g., "London", "New York", "Tokyo")
3. Select forecast days (1-14)
4. Click "Get Weather"
5. You should see the weather forecast displayed

If you see an error, check:

- Backend is running (`http://localhost:8080/api/weather?city=London`)
- API key is set correctly
- Frontend `app.js` has correct backend URL

---

## API Documentation

### Swagger UI (Interactive Documentation)

Once the backend is running, open:

**http://localhost:8080/swagger-ui.html**

This shows all available endpoints, their parameters, and lets you test them directly.

### API Endpoints

#### Get Current Weather

```
GET /api/weather?city=London
```

**Parameters:**

- `city` (required): City name

**Response Example:**

```json
{
  "location": {
    "name": "London",
    "region": "City of London",
    "country": "United Kingdom",
    "lat": 51.52,
    "lon": -0.11,
    "tz_id": "Europe/London",
    "localtime_epoch": 1632844200,
    "localtime": "2021-09-28 17:30"
  },
  "current": {
    "temp_c": 15.2,
    "temp_f": 59.4,
    "humidity": 72,
    "wind_kph": 15.3,
    "condition": {
      "text": "Partly cloudy",
      "icon": "//cdn.weatherapi.com/weather/64x64/day/116.png",
      "code": 1003
    }
  }
}
```

#### Get Weather Forecast

```
GET /api/weather/forecast?city=London&days=5
```

**Parameters:**

- `city` (required): City name
- `days` (required): Number of days (1-14)

---

## Environment Variables

### For Local Development

Create a `.env` file in the root directory (DON'T commit this!):

```properties
# WeatherAPI.com credentials
WEATHER_API_KEY=your_key_here
WEATHER_API_URL=https://api.weatherapi.com/v1/current.json
WEATHER_API_FORECAST_URL=https://api.weatherapi.com/v1/forecast.json

# Optional: Backend configuration
SERVER_PORT=8080
SPRING_PROFILES_ACTIVE=dev
```

### For Production Deployment

When deploying, set these environment variables in your hosting platform:

1. **Render / Railway / Heroku / Vercel:**
   - Go to Project Settings → Environment Variables
   - Add: `WEATHER_API_KEY = your_actual_key`

2. **GitHub Actions / CI/CD:**
   - Go to Settings → Secrets and variables → Actions
   - Add: `WEATHER_API_KEY`

**Never hardcode API keys in code!**

---

## Hosting & Deployment

### Backend Hosting Options

#### 1. **Render.com** (Recommended for beginners - Free tier available)

**Pros:** Free tier exists, easy setup, good performance
**Cons:** Free tier sleeps after inactivity

**Steps:**

1. Create account at [render.com](https://render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Select `backend/` folder in "Root Directory"
5. Build command: `mvn clean package`
6. Start command: `java -jar target/Weather-App-0.0.1-SNAPSHOT.jar`
7. Add environment variables:
   - `WEATHER_API_KEY` = your API key
   - `PORT` = 10000 (Render's default)
8. Deploy!

Your backend will be at: `https://your-app-name.onrender.com`

#### 2. **Railway.app** (Good alternative)

**Pros:** Generous free tier, simple interface
**Cons:** Limited free credits per month

**Steps:**

1. Create account at [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Select your repository
4. Set variables in project settings

#### 3. **Heroku** (More detailed, no longer fully free)

Use Render or Railway instead - they're better for free hosting now.

#### 4. **AWS / Google Cloud / Azure** (Professional)

More complex, pay-as-you-go. Use if you need guaranteed uptime.

---

### Frontend Hosting Options

#### 1. **GitHub Pages** (Recommended - Free & easiest)

**Pros:**

- Completely free
- Integrated with GitHub
- No setup required
- No downtime

**Steps:**

1. Push your code to GitHub
2. Go to Repository Settings → Pages
3. Select source: `main` branch → `frontend/` folder
4. Wait 1-2 minutes for deployment
5. Your site will be at: `https://your-username.github.io/Weather-App/`

**Update frontend API URL:**

- In `frontend/app.js`, change the API URL from `http://localhost:8080` to your deployed backend URL:
  ```javascript
  const API_BASE_URL = "https://your-backend-url.onrender.com";
  ```

#### 2. **Netlify** (Excellent, also free)

**Pros:**

- Fast deployment
- Good performance
- Easy to set up
- Generous free tier

**Steps:**

1. Create account at [netlify.com](https://netlify.com)
2. Connect GitHub repository
3. Build settings:
   - Base directory: `frontend`
   - Build command: (leave empty)
4. Deploy!

#### 3. **Vercel** (Created by Next.js team - also free)

Similar to Netlify, also excellent choice.

---

### Full Deployment Checklist

- [ ] Backend deployed and running
- [ ] Frontend deployed and running
- [ ] Change frontend API URL to point to deployed backend
- [ ] Test API calls from frontend (check browser DevTools → Network)
- [ ] Verify Swagger is accessible: `https://your-backend-url/swagger-ui.html`
- [ ] API key works with deployed backend (test a weather request)
- [ ] Share your frontend URL with friends!

---

## Environment Variables Reference

| Variable                   | Where Used           | Required | Example                                       |
| -------------------------- | -------------------- | -------- | --------------------------------------------- |
| `WEATHER_API_KEY`          | Backend              | Yes      | `ca892cfd99024f19...`                         |
| `WEATHER_API_URL`          | Backend              | No       | `https://api.weatherapi.com/v1/current.json`  |
| `WEATHER_API_FORECAST_URL` | Backend              | No       | `https://api.weatherapi.com/v1/forecast.json` |
| `PORT`                     | Backend (production) | No       | `8080` or `10000`                             |
| `SPRING_PROFILES_ACTIVE`   | Backend              | No       | `dev` or `prod`                               |

---

## Troubleshooting

### Backend Issues

**"Java not found"**

- Install Java 21: [oracle.com](https://www.oracle.com/java/technologies/downloads/)
- Verify: `java -version`

**"Maven not found"**

- Use `./mvnw` or `mvnw.cmd` instead (included in project)
- OR install Maven: [maven.apache.org](https://maven.apache.org/download.cgi)

**"Could not find any Spring Boot project"**

- Make sure you're running command in the `backend/` folder

**API returns 401 or "Invalid API key"**

- Check your API key is set correctly
- Verify it's a valid WeatherAPI.com key
- Check you haven't hardcoded a test key

**Port 8080 already in use**

- Change port in `application.properties`:
  ```properties
  server.port=9090
  ```

### Frontend Issues

**"Cannot reach backend" or CORS error**

- Verify backend is running: `http://localhost:8080`
- Check backend URL in `app.js` is correct
- In backend, CORS should be enabled by default in Spring Boot

**"404 Not Found" on deployed frontend**

- For GitHub Pages: ensure base URL is set correctly
- Check the `<base>` tag in HTML if used

**Weather data not showing**

- Open DevTools (F12) → Network tab
- Check API request in Network tab
- Look for error messages in Console tab
- Verify backend responded with 200 status

### General Issues

**Can't connect backend and frontend**

- Ensure both are running
- Backend: `http://localhost:8080`
- Frontend: `http://localhost:3000` (or file directly)
- Check firewall isn't blocking port 8080

**Changes not reflected**

- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Rebuild backend: `mvn clean package`

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/add-something`
3. Commit changes: `git commit -m "Add feature"`
4. Push to branch: `git push origin feature/add-something`
5. Open a Pull Request

---

## License

This project is open source and available under the MIT License.

---

## Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [WeatherAPI.com Docs](https://www.weatherapi.com/docs/)
- [Swagger/OpenAPI Docs](https://swagger.io/)
- [MDN Web Docs](https://developer.mozilla.org/) - For JavaScript/HTML/CSS

---

## Questions or Issues?

- Check the [Troubleshooting](#troubleshooting) section
- Create an issue in GitHub
- Review Swagger API documentation at `/swagger-ui.html`

**Happy coding! 🚀**
