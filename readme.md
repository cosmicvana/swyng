# Swying \- Your Ticket to Connection 💖

Swying is a modern, mobile-first concept for a social discovery and dating application. It uniquely blends event discovery with social matching, allowing users to connect with others who are interested in the same events, movies, or activities.

## **✨ Features**

- **Event Discovery:** Browse through various categories like movies, concerts, sports, and workshops happening in your city.
- **Location-Based:** Automatically detects the user's city to show relevant local events.
- **Interactive Swiping:** Find potential matches for a specific event. Choose whether you already have tickets or are looking for someone to go with.
- **Live Scene:** A "stories" feature to see what's happening live at different venues around the city.
- **Interactive Map:** Discover popular cafes, bars, and restaurants near you.
- **User Profiles:** A detailed user profile with interests, photo prompts, and a story archive.

## **🛠️ Tech Stack**

- **Framework:** React
- **Styling:** Tailwind CSS
- **Icons:** lucide-react

## **🚀 Getting Started**

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### **Prerequisites**

You need to have Node.js and npm (or yarn) installed on your machine.

- [Node.js](https://nodejs.org/) (which includes npm)

### **Installation & Setup**

1. Clone the repository (or create the project manually):  
   If this were a real Git repository, you would clone it. For now, create a new project folder and place all the provided files inside it according to the structure below.
2. **Navigate to the project directory:**  
   cd your-project-name

3. Install dependencies:  
   This command will install all the necessary packages listed in package.json.  
   npm install

   _(or yarn install if you use Yarn)_

4. Set up your Google Maps API Key (Optional):  
   To enable the "WYA\!" (Map View), you need a Google Maps API key.
   - Go to the [Google Cloud Console](https://console.cloud.google.com/google/maps-apis/overview).
   - Create a new project and enable the "Maps JavaScript API" and "Places API".
   - Get your API key.
   - Open src/components/MapView.js and replace "YOUR_API_KEY_HERE" with your actual key.

### **Running the Application**

Once the installation is complete, you can run the app with the following command:

npm start

_(or yarn start)_

This will start the development server and automatically open the application in your default web browser at http://localhost:3000.

The app is designed for a mobile view, so it's best to open your browser's developer tools and toggle on the device toolbar to simulate a mobile screen.
