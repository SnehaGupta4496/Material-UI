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
