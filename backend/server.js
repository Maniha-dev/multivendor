const app = require("./app");
const connectDatabase = require("./db/Database");


// config
if (process.env.NODE_ENV !== "PRODUCTION") {
    require("dotenv").config({
        path: "backend/config/.env"
    });
}
// Use Google DNS ------------error that always happen
const dns = require("node:dns");


dns.setServers(["8.8.8.8", "8.8.4.4"]);
// connect db
connectDatabase();

// Handling uncaught Exception
process.on("uncaughtException", (err) => {
    console.log(`Error: ${err.message}`);
    console.log("Shutting down the server for handling uncaught exception");
    process.exit(1);
});

// create server
const server = app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`);
});

// Unhandled promise rejection
process.on("unhandledRejection", (err) => {
    console.log(`Error: ${err.message}`);
    console.log("Shutting down the server for unhandled promise rejection");

    server.close(() => {
        process.exit(1);
    });
});
