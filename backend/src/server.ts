import app from "./app.js";
import { env } from "./config/env.js";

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

server.on("error", (error) => {
  console.error("Server startup failed:", error);
  process.exit(1);
});