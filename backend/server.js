const express = require('express');
const cors = require('cors');
const { evaluate } = require('mathjs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files (used in Docker production)
const frontendBuildPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(frontendBuildPath));

// POST /calculate
// Accepts `{ expression: "2+3*4" }` and returns `{ result: 14 }`
app.post('/calculate', (req, res) => {
  const { expression } = req.body;

  if (!expression || typeof expression !== 'string') {
    return res.status(400).json({ error: 'Valid expression is required' });
  }

  try {
    // Math.js evaluate is secure and handles standard expressions
    const result = evaluate(expression);
    
    // Check if result is invalid (e.g. 1/0 is Infinity, invalid string, etc)
    if (result === Infinity || result === -Infinity || Number.isNaN(result)) {
      throw new Error('Math Error');
    }

    res.json({ result });
  } catch (error) {
    // Mathjs throws error on invalid inputs
    res.status(400).json({ error: 'Invalid expression' });
  }
});

// React Router / fallback navigation
app.use((req, res) => {
  res.sendFile(path.join(frontendBuildPath, 'index.html'));
});

// Start the server
app.listen(PORT, () => {
  console.log(`CalcPro Backend Server running on port ${PORT}`);
});
