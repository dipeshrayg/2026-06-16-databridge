/*
 * app.js
 * Contains API logic and data processing for the DataBridge platform.
 * Responsible for handling API requests, data streaming simulation, and ensuring interactivity.
 */

// State management
const state = {
    isStreaming: false,
    streamInterval: null
};

// API Request Logic
async function sendApiRequest() {
    const endpoint = document.getElementById('api-endpoint').value;
    const method = document.getElementById('api-method').value;
    const body = document.getElementById('api-body').value;
    const responseOutput = document.getElementById('response-output');

    if (!endpoint) {
        responseOutput.textContent = 'Error: API endpoint is required.';
        return;
    }

    let options = {
        method,
        headers: { 'Content-Type': 'application/json' },
    };

    // Add body for POST and PUT methods
    if (method === 'POST' || method === 'PUT') {
        try {
            options.body = JSON.stringify(JSON.parse(body));
        } catch (error) {
            responseOutput.textContent = 'Error: Invalid JSON in request body.';
            return;
        }
    }

    // Make the API request
    try {
        responseOutput.textContent = 'Sending request...';
        const response = await fetch(endpoint, options);
        const result = await response.json();
        responseOutput.textContent = JSON.stringify(result, null, 2);
    } catch (error) {
        responseOutput.textContent = `Error: ${error.message}`;
    }
}

// Data Streaming Simulation Logic
function generateRandomData() {
    return {
        timestamp: new Date().toISOString(),
        value: (Math.random() * 100).toFixed(2)
    };
}

function startStreaming() {
    if (state.isStreaming) return;

    const streamOutput = document.getElementById('stream-output');
    state.isStreaming = true;
    streamOutput.textContent = '';

    state.streamInterval = setInterval(() => {
        const data = generateRandomData();
        const newEntry = document.createElement('div');
        newEntry.textContent = `${data.timestamp}: ${data.value}`;
        streamOutput.appendChild(newEntry);

        // Keep the latest data in view
        streamOutput.scrollTop = streamOutput.scrollHeight;
    }, 1000);
}

function stopStreaming() {
    if (!state.isStreaming) return;

    clearInterval(state.streamInterval);
    state.isStreaming = false;
}