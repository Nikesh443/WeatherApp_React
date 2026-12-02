Weatherly is a React app that shows the current weather in Kathmandu when you open it. You can choose another city to see its temperature, humidity, and weather conditions. You can also switch between Celsius and Fahrenheit or choose a light or dark theme. The browser remembers both settings after you refresh the page.

The app has three pages. Home shows the weather. About explains how the app was built. Contact lets you enter your name, email, and message. The form checks your entries, but it does not send messages. React Router lets you move between pages without reloading the app.

I chose OpenWeatherMap because it gives the app temperature, humidity, and weather conditions in one request. When you choose a city, Axios requests its weather and the dashboard updates automatically.

To run the app, install Node.js and open the weatherapp folder in VS Code. Open the terminal and type npm ci to install the packages. Get an API key from OpenWeatherMap and create a file named .env.local next to package.json. In that file, type VITE_OPENWEATHER_API_KEY followed by an equals sign and your API key, all on one line. Then type npm run dev in the terminal and open the local link it shows.
