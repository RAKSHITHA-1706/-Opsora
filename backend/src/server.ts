import app from "./app.js";
import { env } from "./config/env.js";
import prisma from "./config/prisma.js";

const startServer = async () => {
  try {
    await prisma.$connect();

    // Verify database and users table
    const userCount = await prisma.user.count();

    console.log("----------------------------------");
    console.log("PostgreSQL connected successfully");
    console.log(`Total registered users: ${userCount}`);

    const server = app.listen(env.PORT, () => {
      console.log("----------------------------------");
      console.log("OPSORA BACKEND");
      console.log("----------------------------------");

      console.log(`Environment: ${env.NODE_ENV}`);

      console.log(
        `Server: http://localhost:${env.PORT}`
      );

      console.log(
        `Health: http://localhost:${env.PORT}/api/health`
      );

      console.log("----------------------------------");
    });

    server.on("error", async (error) => {
      console.error("Server startup failed:", error);
      await prisma.$disconnect();
      process.exit(1);
    });

    const shutdown = () => {
      server.close(async () => {
        await prisma.$disconnect();
        console.log("Database disconnected");
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);

  } catch (error) {
    console.error("Database connection failed:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
};

startServer();