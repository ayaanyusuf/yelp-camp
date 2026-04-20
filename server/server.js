const app = require('./app');
const connectDB = require('./db')

const startServer = async () => {
  await connectDB();
  app.listen(3000, () => console.log('Server running'));
};

startServer();