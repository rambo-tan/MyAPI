const express = require('express');
require("dotenv").config();

const setupSwagger = require('./swagger');

const app = express();

app.use(express.json());
setupSwagger(app);


const programRoutes = require('./routes/program.routes');
app.use('/programs', programRoutes);


const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

module.exports = app;