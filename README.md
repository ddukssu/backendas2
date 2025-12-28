# Weather Hub & Random Facts 🌤

## Project Description
This is a web application created for **Assignment 2**. The app helps users check real-time weather in any city and also gives a random "useless" fact to make the user smile. The main focus is on **Backend API Integration**, so all data is fetched by the server first to keep it safe and clean.

## Core Features
- **Real-time Weather:** Shows temperature, "feels like" temp, wind speed, and weather description.
- **Location Details:** Displays the city name and country code from the API.
- **Random Facts:** Integrated a second API that shows fun trivia on every search.
- **Responsive Design:** The app looks good on PC and is specially optimized for mobile phones.

## Tech Stack
- **Backend:** Node.js, Express.js
- **API Fetching:** Axios
- **Frontend:** HTML5, CSS3 (Glassmorphism design), JavaScript (Fetch API)
- **Framework:** Bootstrap 5.3

## Setup Instructions
To run this project on your computer:

1. **Clone the project** or copy the files.
2. **Install dependencies**:
   Open your terminal in the project folder and type:
   ```bash
   npm install express axios cors
   ```
3. **Start the server**:
   ```bash
   node server.js
   ```

4. **Open the App**:
   Open `index.html` in your browser or use Live Server.

## API Usage Details

1. **OpenWeather API**: Used for getting weather data.
* Example endpoint: `https://api.openweathermap.org/data/2.5/weather?q={city}&appid={key}`


2. **Useless Facts API**: Used for the fun facts.
* Endpoint: `https://uselessfacts.jsph.pl/random.json?language=en`

## Design Decisions

* **Backend Security**: I put the API requests on the server side. This is better because the user cannot see my API KEY in the browser console.
* **Mobile First**: Used `@media` queries to make sure the "bbox" (content box) doesn't look too small on iPhones and other phones.
* **Glassmorphism**: Added `backdrop-filter: blur` to the CSS to make the UI look modern and aesthetic.
