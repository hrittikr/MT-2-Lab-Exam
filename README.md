# MT2-LabExam

A small Express API and MongoDB shell exercise for an MT2 lab exam.

## Prerequisites

- Node.js 18 or newer
- MongoDB or `mongosh` for the database exercise

## Run the Express app

```powershell
npm install
npm start
```

The API is available at `http://localhost:3000`.

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/` | API information |
| GET | `/api/events` | List events |
| GET | `/api/events/:id` | Get one event |
| POST | `/api/events` | Create an event |
| DELETE | `/api/events/:id` | Delete an event |

Example create request:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/events" `
  -ContentType "application/json" `
  -Body '{"title":"Viva","date":"2026-12-31","location":"Room 101"}'
```

## Run MongoDB script

Start `mongosh`, then run:

```javascript
load("events.mongodb.js")
```

The script creates an `mt2_lab` database, adds an `events` collection, and prints the stored records.

## Screenshots

Place terminal, browser, and MongoDB screenshots in the `screenshots/` folder.
