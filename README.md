# Weather App - COMP3123 Lab Test 2

Mackenzie Hodgson - 101597352
COMP3123 Full Stack Development I, George Brown College

A React weather app. Search for a city and it shows the current weather and a 5-day forecast.

## What it does

- Search any city (Toronto by default)
- Current temp, feels like, weather icon
- Humidity, pressure, wind, cloud cover, sunrise/sunset
- 5-day forecast
- °C / °F switch
- Recent searches
- Background changes colour based on the weather

## API

Uses Open-Meteo, no key needed. Icons from OpenWeatherMap.

- Geocoding: https://geocoding-api.open-meteo.com/v1/search
- Forecast: https://api.open-meteo.com/v1/forecast

## How to run

```
npm install
npm run dev
```

Then open http://localhost:5173

## Made with

React + Vite, axios, RxJS
