import app from './app.js';
import connectDB from './config/database.js';
import config from './config/index.js';

const start = async () => {
  try {
    await connectDB();

    const server = app.listen(config.port, () => {
      console.log(`\n╔══════════════════════════════════════════════════════╗`);
      console.log(`║          STRATIX ALLIANCE API SERVER                 ║`);
      console.log(`╠══════════════════════════════════════════════════════╣`);
      console.log(`║  Environment : ${config.env.padEnd(36)}║`);
      console.log(`║  Port        : ${String(config.port).padEnd(36)}║`);
      console.log(`║  API Base    : http://localhost:${config.port}/api          ║`);
      console.log(`║  Health      : http://localhost:${config.port}/health       ║`);
      console.log(`╚══════════════════════════════════════════════════════╝`);
      console.log('\nServer started successfully');
    });

    // Graceful shutdown
    const gracefulShutdown = (signal) => {
      console.log(`\n${signal} received. Shutting down gracefully...`);
      server.close(() => {
        console.log('HTTP server closed.');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

    process.on('unhandledRejection', (reason) => {
      console.error('Unhandled Promise Rejection:', reason);
      server.close(() => process.exit(1));
    });

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

start();
