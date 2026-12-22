import assert from "node:assert/strict";
import test from "node:test";

process.env.NODE_ENV = "test";
const { app } = await import("./expressApp.js");

test("event API supports required routes and validation", async () => {
  const server = app.listen(0);

  try {
    const address = server.address();
    const baseUrl = `http://127.0.0.1:${address.port}`;

    const home = await fetch(`${baseUrl}/`);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /Welcome to MT2 Event Manager/);

    const rules = await fetch(`${baseUrl}/rules`);
    assert.equal(rules.status, 200);
    assert.match(await rules.text(), /Event Rules/);

    const list = await fetch(`${baseUrl}/events`);
    const initialEvents = await list.json();
    assert.equal(list.status, 200);
    assert.equal(initialEvents.length, 3);
    assert.equal(initialEvents[0].name, "Web Dev Bootcamp");

    const existing = await fetch(`${baseUrl}/events/1`);
    assert.equal(existing.status, 200);

    const missingFields = await fetch(`${baseUrl}/events`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ id: 20 }),
    });
    assert.equal(missingFields.status, 400);

    const invalidFee = await fetch(`${baseUrl}/events`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: 20,
        name: "Test Event",
        club: "Test Club",
        category: "Technical",
        fee: 0,
        seatsLeft: 1,
      }),
    });
    assert.equal(invalidFee.status, 400);

    const duplicate = await fetch(`${baseUrl}/events`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: 1,
        name: "Duplicate",
        club: "Test Club",
        category: "Technical",
        fee: 10,
        seatsLeft: 1,
      }),
    });
    assert.equal(duplicate.status, 409);

    const created = await fetch(`${baseUrl}/events`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        id: 99,
        name: "Poster Making",
        club: "Art Club",
        category: "Cultural",
        fee: 80,
        seatsLeft: 1,
      }),
    });
    assert.equal(created.status, 201);

    const registration = await fetch(`${baseUrl}/events/99/register`, {
      method: "POST",
    });
    assert.equal(registration.status, 200);
    assert.equal((await registration.json()).seatsLeft, 0);

    const fullRegistration = await fetch(`${baseUrl}/events/99/register`, {
      method: "POST",
    });
    assert.equal(fullRegistration.status, 400);

    const updated = await fetch(`${baseUrl}/events/99`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: "Poster Design",
        club: "Art Club",
        category: "Cultural",
        fee: 90,
        seatsLeft: 5,
      }),
    });
    assert.equal(updated.status, 200);
    assert.equal((await updated.json()).name, "Poster Design");

    const deleted = await fetch(`${baseUrl}/events/99`, {
      method: "DELETE",
    });
    assert.equal(deleted.status, 200);

    const missingEvent = await fetch(`${baseUrl}/events/99`);
    assert.equal(missingEvent.status, 404);

    const unknownRoute = await fetch(`${baseUrl}/not-a-route`);
    assert.equal(unknownRoute.status, 404);

    const invalidJson = await fetch(`${baseUrl}/events`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: "{",
    });
    assert.equal(invalidJson.status, 400);
    assert.deepEqual(await invalidJson.json(), { error: "Invalid JSON" });
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
