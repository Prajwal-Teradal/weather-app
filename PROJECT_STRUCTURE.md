# Project Structure & Best Practices

This guide explains why your project is organized the way it is and how to structure it for professional use.

## Current Structure

```
Weather-App/
├── backend/                    # Spring Boot REST API
├── frontend/                   # HTML/CSS/JS UI
├── README.md                   # Main documentation
├── DEPLOYMENT_GUIDE.md         # How to deploy
├── ENVIRONMENT_SETUP.md        # Environment variables
├── .gitignore                  # Files to ignore in Git
└── .env.example                # Example environment variables
```

---

## Why This Structure?

### All in One Repository (Monorepo)

✅ **Advantages:**

- One GitHub repository
- Easier to manage (one clone)
- Related code together
- Single `.gitignore` and `.env`

❌ **Disadvantages:**

- As project grows, can get complex
- Need to scale to separate repos

### Separate Backend and Frontend Folders

✅ **Advantages:**

- Each part has its own dependencies
- Each can be deployed separately
- Clear separation of concerns
- Easy to find code

❌ **Alternatives:** (for larger projects)

- Separate repositories entirely
- Microservices architecture

---

## Structure Recommendations

### For Your Current Project (Beginner)

✅ **Keep your current structure:**

```
Weather-App/
├── README.md                   # Start here
├── DEPLOYMENT_GUIDE.md
├── ENVIRONMENT_SETUP.md
├── .gitignore
├── .env.example
├── backend/
│   ├── pom.xml
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/example/Weather_App/
│   │   │   │       ├── WeatherAppApplication.java
│   │   │   │       ├── controller/
│   │   │   │       ├── service/
│   │   │   │       └── dto/
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   └── target/  (auto-generated, in .gitignore)
└── frontend/
    ├── index.html
    ├── app.js
    └── styles.css
```

**This is perfect for:**

- Learning
- Small projects
- hackathons
- Portfolio projects

---

### For Larger Projects (Future)

When your project grows, consider:

```
Weather-App/
├── docs/                       # Documentation folder
│   ├── API.md
│   ├── SETUP.md
│   ├── DEPLOYMENT.md
│   └── ARCHITECTURE.md
├── backend/
│   ├── pom.xml
│   ├── Dockerfile              # For containerization
│   ├── .dockerignore
│   └── src/
│       ├── main/
│       │   ├── java/
│       │   │   └── com/example/Weather_App/
│       │   │       ├── config/        # NEW: Configuration classes
│       │   │       ├── controller/    # API endpoints
│       │   │       ├── service/       # Business logic
│       │   │       ├── dto/          # Data transfer objects
│       │   │       ├── entity/        # NEW: Database entities
│       │   │       ├── repository/    # NEW: Database access
│       │   │       ├── exception/     # NEW: Custom exceptions
│       │   │       └── util/          # NEW: Utility classes
│       │   └── resources/
│       │       └── application.properties
│       └── test/
├── frontend/
│   ├── package.json            # NEW: If using npm
│   ├── public/                 # NEW: Static files
│   │   └── index.html
│   ├── src/                    # NEW: Source folder
│   │   ├── js/
│   │   │   └── app.js
│   │   ├── css/
│   │   │   └── styles.css
│   │   └── components/         # NEW: Reusable components
│   └── dist/                   # NEW: Build output (in .gitignore)
├── .github/
│   └── workflows/              # NEW: GitHub Actions (CI/CD)
│       └── deploy.yml
├── .gitignore
├── .env.example
├── .dockerignore               # NEW
├── docker-compose.yml          # NEW: Run both locally
└── README.md
```

---

## Folder Purposes

### Backend Folders

| Folder        | Purpose               | Example                                 |
| ------------- | --------------------- | --------------------------------------- |
| `controller/` | Handles HTTP requests | `WeatherController.java`                |
| `service/`    | Business logic        | `WeatherService.java` (calls API)       |
| `dto/`        | Data classes          | `WeatherResponse.java`, `Current.java`  |
| `entity/`     | Database models       | `User.java`, `Forecast.java`            |
| `repository/` | Database access       | `UserRepository.java`                   |
| `config/`     | Configuration         | `SwaggerConfig.java`, `CorsConfig.java` |
| `exception/`  | Error handling        | `WeatherApiException.java`              |
| `util/`       | Helper functions      | `DateFormatter.java`                    |

### Frontend Folders

| Folder        | Purpose           | Example                          |
| ------------- | ----------------- | -------------------------------- |
| `src/`        | Source code       | Where you write HTML/CSS/JS      |
| `public/`     | Static files      | `index.html`, `favicon.ico`      |
| `components/` | Reusable UI parts | `SearchBar.js`, `WeatherCard.js` |
| `css/`        | Stylesheets       | `styles.css`, `responsive.css`   |
| `js/`         | JavaScript logic  | `app.js`, `api.js`               |
| `assets/`     | Images/fonts      | `weather-icons/`, `fonts/`       |
| `dist/`       | Built output      | (auto-generated, in .gitignore)  |

---

## What Should Be in Git?

### ✅ COMMIT THESE

```
backend/
  src/
  pom.xml
frontend/
  src/
  index.html
  package.json (if using npm)
.gitignore
.env.example
README.md
DEPLOYMENT_GUIDE.md
.github/workflows/
```

### ❌ DO NOT COMMIT THESE

```
.env                    # Contains secrets
backend/target/         # Auto-generated
backend/node_modules/   # Auto-generated
frontend/node_modules/  # Auto-generated
frontend/dist/          # Auto-generated
*.log
*.class
.DS_Store
.idea/
.vscode/
```

Already handled by `.gitignore` - but important to understand why!

---

## Naming Conventions

### Java Classes

```java
// Controllers - Verb + Controller
WeatherController.java
UserController.java
ForecastController.java

// Services - Verb + Service
WeatherService.java
EmailService.java
FileService.java

// DTOs - Model Name + DTO
WeatherResponse.java
UserDTO.java
ApiRequest.java

// Entities - Model Name
User.java
Forecast.java
Location.java
```

### Packages

```java
com.example.weatherapp.controller
com.example.weatherapp.service
com.example.weatherapp.dto
com.example.weatherapp.entity
com.example.weatherapp.repository
com.example.weatherapp.util
```

Not: `com.example.weatherapp.mycontroller` ❌

### Files/Folders

- Use **PascalCase** for Java classes: `WeatherService.java`
- Use **camelCase** for JavaScript: `fetchWeather.js`, `getCoordinates.js`
- Use **kebab-case** for files that aren't classes: `app-config.js`
- Use **UPPERCASE** for constants: `API_KEY`, `MAX_DAYS`

### Variables

```java
// Java
String cityName = "London";  // camelCase
final int MAX_DAYS = 14;     // UPPERCASE for constants

```

```javascript
// JavaScript
const apiBaseUrl = "http://localhost:8080"; // camelCase
const API_KEY = "abc123"; // UPPERCASE for constants
let isLoading = false; // is/has prefix for booleans
```

---

## Code Organization Best Practices

### Backend: Controller

```java
@RestController
@RequestMapping("/api")
public class WeatherController {

    @Autowired
    private WeatherService weatherService;

    // Group related endpoints together

    // Search endpoints
    @GetMapping("/weather")
    public WeatherResponse getCurrentWeather(@RequestParam String city) { }

    // Forecast endpoints
    @GetMapping("/weather/forecast")
    public List<WeatherResponse> getForecast(@RequestParam String city) { }

    // Error handling
    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleError(Exception e) { }
}
```

### Backend: Service

```java
@Service
public class WeatherService {

    @Autowired
    private RestTemplate restTemplate;

    @Value("${weather.api.key}")
    private String apiKey;

    // Separate concerns
    public WeatherResponse getCurrentWeather(String city) {
        // 1. Validate input
        validateCity(city);

        // 2. Call API
        return callWeatherApi(city);

        // 3. Transform data
        // 4. Return result
    }

    private void validateCity(String city) { }
    private WeatherResponse callWeatherApi(String city) { }
}
```

### Frontend: Separate Concerns

```javascript
// app.js - Main logic
const API_BASE_URL = "http://localhost:8080";

async function searchWeather() {
  const city = document.getElementById("cityInput").value;
  const days = document.getElementById("daysInput").value;

  const data = await fetchWeather(city, days);
  displayWeather(data);
}

// api.js - API calls
async function fetchWeather(city, days) {
  const response = await fetch(
    `${API_BASE_URL}/api/weather/forecast?city=${city}&days=${days}`,
  );
  return response.json();
}

// ui.js - Display logic
function displayWeather(data) {
  document.getElementById("result").innerHTML = renderWeather(data);
}
```

---

## GitFlow / Version Control

### Branch Naming

```
main              # Production-ready code
├── develop       # Development branch
│   ├── feature/add-dark-mode
│   ├── bugfix/fix-negative-temperatures
│   └── feature/add-user-authentication
```

### Commit Message Convention

```
# Format: type(scope): message

# Examples:
git commit -m "feat(backend): add hourly weather forecast"
git commit -m "fix(frontend): correct weather icon display"
git commit -m "docs: update deployment guide"
git commit -m "refactor(service): simplify API response handling"

# Types:
# feat     - New feature
# fix      - Bug fix
# docs     - Documentation
# refactor - Code reorganization
# test     - Tests
# style    - Formatting
```

---

## README Best Practices

Your README should answer:

1. **What is this?** (2 sentences)
2. **How do I install it?** (Step-by-step)
3. **How do I use it?** (Examples)
4. **How do I deploy it?** (Link to guide)
5. **Where's the documentation?** (Links)

That's it! You've already done this well in your README.md 👍

---

## Documentation Files

| File                   | Purpose                             |
| ---------------------- | ----------------------------------- |
| `README.md`            | Main overview (what, how, why)      |
| `DEPLOYMENT_GUIDE.md`  | How to deploy to production         |
| `ENVIRONMENT_SETUP.md` | How to configure variables          |
| `API.md`               | (Future) Detailed API documentation |
| `CONTRIBUTING.md`      | (Future) How to contribute          |
| `ARCHITECTURE.md`      | (Future) Technical design decisions |

---

## IDE Setup

### For VS Code

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "[java]": {
    "editor.defaultFormatter": "redhat.java"
  },
  "files.exclude": {
    "**/target": true,
    "**/node_modules": true
  }
}
```

Create `.vscode/extensions.json`:

```json
{
  "recommendations": [
    "redhat.java",
    "microsoft.java-debug",
    "redhat.vscode-xml",
    "esbenp.prettier-vscode",
    "ms-python.python"
  ]
}
```

---

## Progress Checklist

- [ ] Understand folder structure
- [ ] Know what goes in each folder
- [ ] Follow naming conventions
- [ ] Keep code organized and clean
- [ ] Commit good commit messages
- [ ] Keep `.env` out of Git
- [ ] Document as you go
- [ ] Ask teammates/reviewers for feedback

---

## Summary

Your current structure is **excellent for a beginner project**:

- ✅ Clear separation (backend/frontend)
- ✅ Easy to understand
- ✅ Good for learning
- ✅ Easy to deploy

As you grow:

- Add more folders in backend (`config/`, `repository/`, etc.)
- Add more frontend organization (`components/`, `utils/`, etc.)
- Consider Docker and Docker Compose
- Add CI/CD with GitHub Actions
- Move to separate repositories if needed

**For now: congratulations on having a professional-looking project structure!** 🎉
