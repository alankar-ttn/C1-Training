const app = require('./app');
const connectDatabase = require('../config/database');
const { seedData } = require('../../database/seed-data');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDatabase();
  await seedData();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
