import http from "http";
import app from "./src/app.js";
import connectToDB from "./src/config/database.js";
import { initSocket } from "./src/sockets/server.socket.js";

const PORT = Number(process.env.PORT) || 3000;
const SERVER_URL = process.env.SERVER_URL || `http://localhost:${PORT}`;

const httpServer = http.createServer(app);
initSocket(httpServer);

async function start() {
    await connectToDB();

    httpServer.listen(PORT, () => {
        console.log(`Oi API running on ${SERVER_URL} (port ${PORT})`);
    });
}

start().catch((error) => {
    console.error("Failed to start server:", error);
    process.exit(1);
});
