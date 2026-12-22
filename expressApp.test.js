import assert from "node:assert/strict";
import test from "node:test";

process.env.NODE_ENV = "test";
const { app } = await import("./expressApp.js");

test("GET / returns API information", async () => {
  const server = app.listen(0);

  try {
    const address = server.address();
    const response = await fetch(`http://127.0.0.1:${address.port}/`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.equal(body.message, "MT2 Lab Exam API");
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

test("GET /api/events/:id returns 404 for unknown events", async () => {
  const server = app.listen(0);

  try {
    const address = server.address();
    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/events/999`,
    );

    assert.equal(response.status, 404);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
