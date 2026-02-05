const express = require('express');
const app = express();
app.use(express.json()); // Middleware to parse JSON bodies

// Function to get the port from command line arguments
const getPort = () => {
  const portArgIndex = process.argv.indexOf('--port');
  if (portArgIndex > -1 && process.argv[portArgIndex + 1]) {
    return parseInt(process.argv[portArgIndex + 1], 10);
  }
  return process.env.PORT || 3000;
};

const port = getPort();

// Root endpoint
app.get('/', (req, res) => {
  res.send('Hello, Want Will Won\'t!');
});

// API endpoint to create a new session
app.post('/api/session', (req, res) => {
  // For now, we'll just generate a random session ID
  const sessionId = Math.random().toString(36).substring(2, 8).toUpperCase();
  console.log(`New session created with ID: ${sessionId}`);
  res.status(201).json({
    message: 'Session created successfully!',
    sessionId: sessionId,
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
