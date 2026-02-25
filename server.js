require("dotenv").config();
const app = require("./src/app");
const { connectDB, sequelize } = require("./src/config/database");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();
  await sequelize.sync(); // sync database

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
};

startServer();