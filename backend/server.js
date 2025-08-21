const express = require('express');
const cors = require('cors');
const recipeRoutes = require('./routes/recipeRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', recipeRoutes);

app.listen(PORT, () => { console.log(`Server running on port ${PORT}`) });