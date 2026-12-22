// Run in mongosh: load("events.mongodb.js")

const eventDatabase = db.getSiblingDB("mt2_lab");
const events = eventDatabase.events;

events.deleteMany({});

events.insertMany([
  {
    title: "Lab Orientation",
    date: "2026-12-23",
    location: "Computer Lab",
  },
  {
    title: "Final Project Presentation",
    date: "2026-12-30",
    location: "Auditorium",
  },
]);

print("All events:");
printjson(events.find().toArray());

print("Events in Computer Lab:");
printjson(events.find({ location: "Computer Lab" }).toArray());
