const app = require('./app');
const connectDB = require('./config/db.config');
const { PORT } = require('./config/env.config');

async function startServer() {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`Server listening on port ${PORT}`);
    });
}

startServer();
