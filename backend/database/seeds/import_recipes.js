const fs = require('fs');
const db = require('../db');
const path = require('path');

const filePath = path.join(__dirname, '../../US_recipes.json');

async function importRecipes() {
  try {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

    // Create table if it doesn't exist
    db.serialize(() => {
      db.run(`
        CREATE TABLE IF NOT EXISTS recipes (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          cuisine TEXT,
          title TEXT,
          rating REAL,
          prep_time INTEGER,
          cook_time INTEGER,
          total_time INTEGER,
          description TEXT,
          nutrients TEXT,
          serves TEXT
        )
      `);

      db.run('BEGIN TRANSACTION');
      const stmt = db.prepare(`
        INSERT INTO recipes (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          const recipe = data[key];
          
          const rating = isNaN(recipe.rating) || recipe.rating === '' ? null : parseFloat(recipe.rating);
          const prep_time = isNaN(recipe.prep_time) || recipe.prep_time === '' ? null : parseInt(recipe.prep_time);
          const cook_time = isNaN(recipe.cook_time) || recipe.cook_time === '' ? null : parseInt(recipe.cook_time);
          const total_time = isNaN(recipe.total_time) || recipe.total_time === '' ? null : parseInt(recipe.total_time);

          stmt.run(
            recipe.cuisine,
            recipe.title,
            rating,
            prep_time,
            cook_time,
            total_time,
            recipe.description,
            JSON.stringify(recipe.nutrients),
            recipe.serves
          );
        }
      }

      stmt.finalize();
      db.run('COMMIT', (err) => {
        if (err) {
          console.error('Data import failed:', err.message);
          return;
        }
        console.log('Data import successful!');
      });
    });

  } catch (err) {
    console.error('Data parsing or file reading failed:', err);
  } finally {
    // A slight delay is added to ensure all writes are complete before the process exits.
    setTimeout(() => {
      db.close((err) => {
        if (err) {
          console.error(err.message);
        } else {
          console.log('Database connection closed.');
        }
      });
    }, 1000); // 1 second delay
  }
}

importRecipes();