Weather Cards App
A simple React app that lets you manually enter weather details to create attractive weather cards in a responsive grid. Cards are saved locally in browser storage and persist on page reload. No external APIs or network calls.

Features
Enter City, Country, Unit (°C/°F), Temperature, Feels like, Condition, Humidity, Wind.

Add weather cards dynamically.

Remove individual cards.

Clear all cards with confirmation.

Responsive layout: single column on small screens, multiple columns on larger screens.

Polished and accessible UI with validation and friendly error messages.

Condition icons matching weather description.

Last updated time shown as “x min ago”.

Persistent data with localStorage.

Getting Started
Prerequisites
Node.js and npm installed

Installation
Clone or download the project folder.

Open terminal and navigate to the project folder.

Run npm install to install dependencies.

Run npm start to start the development server.

Open http://localhost:3000 in your browser.

Testing Instructions
Add 3 or more valid weather cards.

Remove any card by clicking the × button.

Click “Clear All” and confirm to empty the cards.

Refresh the page to verify cards persist.

Try inputs with empty city or non-numeric values and observe validation errors.

Resize the browser window to test responsive grid layout.

Technologies Used
React (Functional Components and Hooks)

CSS Grid and Flexbox for responsive layout

LocalStorage for data persistence

