
const http = require("http");

function createServer() {
    const server = http.createServer((req, res) => {
        if (req.url === "/" && req.method === "GET") {
            res.writeHead(200, { "Content-Type": "text/plain" });
            res.end("Hello from Node.js server!");
        } else {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Page not found");
        }
    });

    return server;
}

module.exports = createServer;

// Start the server when this file is run directly
if (require.main === module) {
    const server = createServer();

    server.listen(9000, () => {
        console.log("Server running at http://localhost:9000");
    });
}
