
const { test, before, after } = require("node:test");
const assert = require("node:assert");
const createServer = require("../server");

let server;
let baseUrl;

before(async () => {
    server = createServer();

    await new Promise((resolve) => {
        server.listen(0, () => {
            const port = server.address().port;
            baseUrl = `http://localhost:${port}`;
            resolve();
        });
    });
});

after(async () => {
    await new Promise((resolve) => {
        server.close(resolve);
    });
});

test("GET / should return a welcome message", async () => {
    const response = await fetch(baseUrl);
    const message = await response.text();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(message, "Hello from Node.js server!");
});

test("Unknown routes should return 404", async () => {
    const response = await fetch(`${baseUrl}/unknown`);
    const message = await response.text();

    assert.strictEqual(response.status, 404);
    assert.strictEqual(message, "Page not found");
});
