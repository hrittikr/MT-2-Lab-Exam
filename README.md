# MT2-LABEXAM

An event management API built with Express, plus MongoDB queries for the MT2 lab exercise.

> The Set G PDF containing the exact six initial MongoDB event records was not provided. The six records in `events.mongodb.js` are examples; replace them with the PDF data before using them as the final assignment seed.

## Requirements

- Node.js 18 or newer
- MongoDB and `mongosh` for the database exercise

## Installation and server

```powershell
npm install
node expressApp.js
```

The server starts at `http://localhost:3000`. To run the automated API checks:

```powershell
npm test
```

## API routes

| Method | Route | Description |
| --- | --- | --- |
| GET | `/` | Welcome HTML page |
| GET | `/rules` | Three event rules |
| GET | `/events` | List all events |
| GET | `/events/:id` | Find an event by ID |
| POST | `/events` | Add an event; provide all fields including a unique ID |
| PUT | `/events/:id` | Replace event details (name, club, category, fee, seatsLeft) |
| DELETE | `/events/:id` | Delete an event |
| POST | `/events/:id/register` | Register for an event and reduce seats by one |

Event fields are `id`, `name`, `club`, `category`, `fee`, and `seatsLeft`. The API returns `400` for invalid event data, invalid JSON, or registration when seats are full; `404` for missing events/routes; and `409` for duplicate IDs.

Example POST body:

```json
{
  "id": 4,
  "name": "Poster Making",
  "club": "Art Club",
  "category": "Cultural",
  "fee": 80,
  "seatsLeft": 25
}
```

## MongoDB exercise

Start `mongosh` connected to your MongoDB server, then run:

```javascript
load("events.mongodb.js")
```

The script selects `eventsDB`, inserts six initial records, and runs Q5–Q9 in order. Run it once against an empty `eventsDB.events` collection. Replace its example seed records with the six exact Set G PDF records first.

## Screenshots

Save screenshots of the server, browser pages, Postman success/error requests, and MongoDB Q5–Q9 output in `screenshots/`. No evidence screenshots are included yet; capture them from your own running server, Postman, and MongoDB session.
