# Weatherly

Weatherly is a simple weather dashboard for checking current conditions in a few cities across Nepal. It gives you the essentials at a glance, with a clean interface that you can make your own.

## What you can do

- Check the current weather in Kathmandu, Pokhara, Biratnagar, Lalitpur, and Bhaktapur.
- See the temperature, feels-like temperature, humidity, wind speed, pressure, visibility, sunrise, and sunset.
- Switch between Celsius and Fahrenheit.
- Choose a light or dark theme.
- Browse the Home, About, and Contact pages.

Your temperature unit and theme preference are saved in your browser. Weather information is provided by [OpenWeather](https://openweathermap.org/).

## Getting started

You’ll need [Node.js](https://nodejs.org/) and npm installed.

1. Open a terminal in the project folder.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL shown in your terminal.

## Other commands

```bash
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Check the code with ESLint
```

## Built with

- React
- Vite
- React Router
- Axios
- OpenWeather API

## A quick note

The Contact page is currently a demo: submitting the form won’t send a message. The dashboard shows current weather rather than a multi-day forecast.
