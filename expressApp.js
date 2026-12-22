import express from "express";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

const events = [
  {
    id: 1,
    title: "Lab Orientation",
    date: "2026-12-23",
    location: "Computer Lab",
  },
];

app.get("/", (request, response) => {
  response.json({
    message: "MT2 Lab Exam API",
    endpoints: ["/api/events", "/api/events/:id"],
  });
});

app.get("/api/events", (request, response) => {
  response.json(events);
});

app.get("/api/events/:id", (request, response) => {
  const event = events.find((item) => item.id === Number(request.params.id));

  if (!event) {
    return response.status(404).json({ error: "Event not found" });
  }

  response.json(event);
});

app.post("/api/events", (request, response) => {
  const { title, date, location } = request.body;

  if (!title || !date || !location) {
    return response.status(400).json({
      error: "title, date, and location are required",
    });
  }

  const event = {
    id: events.length ? Math.max(...events.map((item) => item.id)) + 1 : 1,
    title,
    date,
    location,
  };

  events.push(event);
  response.status(201).json(event);
});

app.delete("/api/events/:id", (request, response) => {
  const index = events.findIndex(
    (item) => item.id === Number(request.params.id),
  );

  if (index === -1) {
    return response.status(404).json({ error: "Event not found" });
  }

  const [deletedEvent] = events.splice(index, 1);
  response.json(deletedEvent);
});

export { app };

if (process.env.NODE_ENV !== "test") {
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}
