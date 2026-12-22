# MT2-LABEXAM

An event management API built with Express and an independent MongoDB query exercise for MT2 Lab Examination, Set G.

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

The script selects `eventsDB`, inserts the six Set G records, then runs Q5–Q9 in order. Run it once against an empty `eventsDB.events` collection; rerunning the setup inserts duplicate event IDs.

## Screenshots

Save screenshots of the server, browser pages, Postman success/error requests, and MongoDB Q5–Q9 output in `screenshots/`.
