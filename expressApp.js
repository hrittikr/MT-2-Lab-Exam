import express from "express";

const app = express();
const port = 3000;

app.use(express.json());

const events = [
  {
    id: 1,
    name: "Web Dev Bootcamp",
    club: "Coding Club",
    category: "Technical",
    fee: 200,
    seatsLeft: 30,
  },
  {
    id: 2,
    name: "Startup Pitch",
    club: "Entrepreneurship Cell",
    category: "Business",
    fee: 150,
    seatsLeft: 20,
  },
  {
    id: 3,
    name: "Cultural Night",
    club: "Cultural Club",
    category: "Cultural",
    fee: 100,
    seatsLeft: 50,
  },
];

const requiredFields = ["id", "name", "club", "category", "fee", "seatsLeft"];

function validateEvent(body, { requireId = true } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return "A JSON object is required";
  }

  const fields = requireId ? requiredFields : requiredFields.slice(1);
  const missingField = fields.find(
    (field) =>
      body[field] === undefined ||
      body[field] === null ||
      (typeof body[field] === "string" && body[field].trim() === ""),
  );

  if (missingField) {
    return `${missingField} is required`;
  }

  if (
    requireId &&
    (!Number.isInteger(body.id) || body.id <= 0)
  ) {
    return "id must be a positive integer";
  }

  if (typeof body.fee !== "number" || !Number.isFinite(body.fee) || body.fee <= 0) {
    return "fee must be a positive number";
  }

  if (!Number.isInteger(body.seatsLeft) || body.seatsLeft < 0) {
    return "seatsLeft must be a non-negative integer";
  }

  for (const field of ["name", "club", "category"]) {
    if (typeof body[field] !== "string") {
      return `${field} must be a string`;
    }
  }

  return null;
}

function findEvent(id) {
  return events.find((event) => event.id === Number(id));
}

app.get("/", (request, response) => {
  response.type("html").send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>MT2 Event Manager</title>
  </head>
  <body>
    <main>
      <h1>Welcome to MT2 Event Manager</h1>
      <p>Welcome to the college fest! Explore events and register for your favorites.</p>
      <nav><a href="/rules">Event rules</a> | <a href="/events">View events</a></nav>
    </main>
  </body>
</html>`);
});

app.get("/rules", (request, response) => {
  response.type("html").send(`<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>Event Rules</title></head>
  <body>
    <h1>Event Rules</h1>
    <ul>
      <li>Register only when seats are available.</li>
      <li>Pay the listed event fee during registration.</li>
      <li>Provide accurate details when adding or updating an event.</li>
    </ul>
    <a href="/">Home</a>
  </body>
</html>`);
});

app.get("/events", (request, response) => {
  response.json(events);
});

app.get("/events/:id", (request, response) => {
  const event = findEvent(request.params.id);

  if (!event) {
    return response.status(404).json({ message: "Event not found" });
  }

  response.json(event);
});

app.post("/events", (request, response) => {
  const validationError = validateEvent(request.body);

  if (validationError) {
    return response.status(400).json({ message: validationError });
  }

  if (findEvent(request.body.id)) {
    return response.status(409).json({ message: "Event ID already exists" });
  }

  const event = {
    id: request.body.id,
    name: request.body.name.trim(),
    club: request.body.club.trim(),
    category: request.body.category.trim(),
    fee: request.body.fee,
    seatsLeft: request.body.seatsLeft,
  };

  events.push(event);
  response.status(201).json({
    message: "Event added successfully",
    event,
  });
});

app.put("/events/:id", (request, response) => {
  const event = findEvent(request.params.id);

  if (!event) {
    return response.status(404).json({ message: "Event not found" });
  }

  const validationError = validateEvent(request.body, { requireId: false });

  if (validationError) {
    return response.status(400).json({ message: validationError });
  }

  Object.assign(event, {
    name: request.body.name.trim(),
    club: request.body.club.trim(),
    category: request.body.category.trim(),
    fee: request.body.fee,
    seatsLeft: request.body.seatsLeft,
  });

  response.json({
    message: "Event updated successfully",
    event,
  });
});

app.delete("/events/:id", (request, response) => {
  const index = events.findIndex(
    (event) => event.id === Number(request.params.id),
  );

  if (index === -1) {
    return response.status(404).json({ message: "Event not found" });
  }

  const [deletedEvent] = events.splice(index, 1);
  response.json({
    message: "Event deleted successfully",
    event: deletedEvent,
  });
});

app.post("/events/:id/register", (request, response) => {
  const event = findEvent(request.params.id);

  if (!event) {
    return response.status(404).json({ message: "Event not found" });
  }

  if (event.seatsLeft === 0) {
    return response.status(400).json({ message: "No seats available" });
  }

  event.seatsLeft -= 1;
  response.json({
    message: "Registration successful",
    event,
  });
});

app.use((request, response) => {
  response.status(404).json({ message: "Route not found" });
});

app.use((error, request, response, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return response.status(400).json({ message: "Invalid JSON" });
  }

  if (response.headersSent) {
    return next(error);
  }

  console.error(error);
  response.status(500).json({ message: "Internal server error" });
});

export { app, events };

if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => {
    console.log(`Express Server running at http://localhost:${port}`);
  });
}
