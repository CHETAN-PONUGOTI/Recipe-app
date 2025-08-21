// backend/routes/recipeRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../database/db');
const { buildSearchQuery } = require('../utils/recipeParser');

// Get all recipes (paginated)
router.get('/recipes', async (req, res) => {
  // Add this line to log a message in the terminal when the endpoint is hit
  console.log('GET request to /api/recipes received.'); 

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  try {
    const totalRow = await new Promise((resolve, reject) => {
      db.get('SELECT COUNT(*) AS total FROM recipes', (err, row) => {
        if (err) reject(err);
        resolve(row);
      });
    });
    const total = totalRow.total;

    const recipesRows = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM recipes ORDER BY rating DESC NULLS LAST LIMIT ? OFFSET ?', [limit, offset], (err, rows) => {
        if (err) reject(err);
        resolve(rows);
      });
    });

    res.json({
      page,
      limit,
      total,
      data: recipesRows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Search recipes
router.get('/recipes/search', async (req, res) => {
  // Add this line as well for the search endpoint
  console.log('GET request to /api/recipes/search received.'); 
  
  try {
    const { query, values } = buildSearchQuery(req.query);
    
    if (!query) {
        return res.status(400).json({ error: 'Invalid search parameters' });
    }

    const result = await new Promise((resolve, reject) => {
      db.all(query, values, (err, rows) => {
        if (err) reject(err);
        resolve(rows);
      });
    });

    res.json({ data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;