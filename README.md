# DataBridge - Real-time Data Integration Platform

DataBridge is a professional-grade platform designed for real-time data integration in the fintech domain. It provides tools to build API requests and simulate real-time data streaming, helping developers test and debug their APIs effectively.

## Features

1. **API Request Builder**
   - Compose and send API requests with configurable URL, HTTP methods (GET, POST, PUT, DELETE), and request bodies.
   - View server responses directly in the interface.

2. **Data Streaming Simulator**
   - Simulate real-time data streaming for debugging and visualization.
   - Start and stop streaming on demand.
   - View streamed data in a scrollable live feed.

## Live Demo
Experience the live demo of DataBridge here: [Live Demo](#)

## Project Structure

The project is built using plain HTML, CSS, and JavaScript without any additional frameworks. Below is an overview of the project files:

- **index.html**: The main application shell, providing the structure and UI layout for the platform.
- **styles.css**: Contains all the styling for the application (included inline in `index.html` for simplicity).
- **app.js**: Contains the core JavaScript logic for handling API requests and managing the data streaming simulator.
- **README.md**: Provides an overview of the project, how to use it, and what it demonstrates.

## How to Run

DataBridge is a lightweight web application that runs entirely in the browser. Follow these steps to run the platform locally:

1. Clone the repository:
   ```bash
   git clone <repo-link>
   cd databridge
   ```

2. Open `index.html` in any modern web browser (e.g., Google Chrome, Mozilla Firefox).

3. Explore the available features:
   - Navigate between the **API Request Builder** and **Data Streaming Simulator** using the navigation bar at the top.
   - Interact with the tools to perform API requests and simulate data streaming.

## Controls 

### API Request Builder
- **API Endpoint**: Enter the URL for the API you wish to call.
- **HTTP Method**: Select the HTTP method (GET, POST, PUT, DELETE).
- **Request Body**: Input the JSON body for POST or PUT requests.
- **Send Request**: Click the button to send the API request and view the response below.

### Data Streaming Simulator
- **Start Stream**: Begins the simulation of real-time data streaming.
- **Stop Stream**: Stops the data streaming simulation.
- **Streamed Data**: Displays the streamed data in real-time within a scrollable container.

## Key Demonstrations

1. **Interactive API Testing**
   - Build and test various API requests in the browser.
   - View responses immediately to debug and validate API functionality.

2. **Real-time Data Simulation**
   - Emulate data streams to test real-time data handling capabilities.
   - Useful for fintech developers working on live trading systems, financial feeds, or any data stream-based applications.

## Customization

- The design of the platform follows a modern and professional aesthetic with a blue and white color scheme.
- Modify the styles in the `<style>` section of `index.html` for custom branding or visual changes.
- Extend the JavaScript logic in `app.js` to add more features or to integrate with your APIs or data streams.

## Browser Compatibility
This project is compatible with modern web browsers, including:
- Google Chrome (latest version)
- Mozilla Firefox (latest version)
- Microsoft Edge (latest version)

## Contribution
We welcome contributions to improve the DataBridge platform! If you have ideas for new features or find any issues, feel free to open a pull request or file an issue on the GitHub repository.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
This project was built as part of an effort to create a simple yet powerful tool for developers in the fintech domain to visualize real-time data and test API integrations effectively.