# Weather App

A basic weather application built with **React**, **Vite**, **Material UI (MUI)**, and the **OpenWeatherMap API**. Users can search for any city to view its current weather conditions, temperatures, and humidity.

## Features

- **City Weather Search**: Search for weather data by city name using a Material UI form (`TextField` and `Button`).
- **Weather Details Card**: Displays temperature, minimum & maximum temperature, humidity, feels-like temperature, and weather description (in metric units / °C).
- **Dynamic Visuals & Icons**: Updates the card banner image and weather icon (`SunnyIcon`, `ThunderstormIcon`, or `AcUnitIcon`) based on temperature and humidity conditions.
- **Default City View**: Loads with initial weather data for Delhi.
- **Error Handling**: Displays an error message (`"No such place exist!"`) when an invalid or unknown city is searched.

## Tech Stack

- **Frontend**: React 19, Vite
- **UI Library**: Material UI (`@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`, `@fontsource/roboto`)
- **API**: [OpenWeatherMap Current Weather API](https://openweathermap.org/current)

## Project Structure

```text
Material UI/
├── package.json
└── mini-project-react/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx           # Root component rendering WeatherApp
        ├── WeatherApp.jsx    # Holds weather state and coordinates SearchBox & InfoBox
        ├── SearchBox.jsx     # City search form and OpenWeatherMap API integration
        ├── SearchBox.css
        ├── InfoBox.jsx       # Material UI Card displaying weather details & dynamic media
        ├── InfoBox.css
        └── main.jsx
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation & Running Locally

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate into the React app directory:
   ```bash
   cd mini-project-react
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal (typically `http://localhost:5173`) in your browser.

## Available Scripts

Run these commands inside `mini-project-react/`:

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the app for production |
| `npm run lint` | Runs ESLint across the project |
| `npm run preview` | Previews the production build locally |

## API Configuration

Weather data is fetched in `mini-project-react/src/SearchBox.jsx` from:

```text
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric
```

> **Note:** If you fork or deploy this project, consider replacing `API_KEY` in `mini-project-react/src/SearchBox.jsx` with your own [OpenWeatherMap API key](https://openweathermap.org/api) stored in a Vite environment variable (`import.meta.env.VITE_...`) rather than committing keys directly in source code.
