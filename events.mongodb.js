// Run once in mongosh against an empty eventsDB.events collection.
(() => {
  const events = db.getSiblingDB("eventsDB").events;

  print("Initial six events:");
  printjson(
    events.insertMany([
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
        name: "Photography Walk",
        club: "Photo Club",
        category: "Cultural",
        fee: 100,
        seatsLeft: 0,
      },
      {
        id: 3,
        name: "24-Hour Hackathon",
        club: "Coding Club",
        category: "Technical",
        fee: 300,
        seatsLeft: 12,
      },
      {
        id: 4,
        name: "Classical Dance Night",
        club: "Dance Club",
        category: "Cultural",
        fee: 150,
        seatsLeft: 40,
      },
      {
        id: 5,
        name: "Startup Pitch",
        club: "E-Cell",
        category: "Business",
        fee: 250,
        seatsLeft: 8,
      },
      {
        id: 6,
        name: "Quiz Mania",
        club: "Quiz Club",
        category: "General",
        fee: 50,
        seatsLeft: 0,
      },
    ]),
  );

  print("Q5: Insert AI Workshop");
  printjson(
    events.insertOne({
      id: 7,
      name: "AI Workshop",
      club: "Coding Club",
      category: "Technical",
      fee: 180,
      seatsLeft: 25,
    }),
  );
  print("Q5: Display all Technical events");
  printjson(events.find({ category: "Technical" }).toArray());

  print("Q6: Events with fees from 100 to 250, inclusive");
  printjson(
    events
      .find(
        { fee: { $gte: 100, $lte: 250 } },
        { _id: 0, name: 1, fee: 1 },
      )
      .toArray(),
  );

  print("Q7: Available Technical and Business events, sorted by fee");
  printjson(
    events
      .find(
        { category: { $in: ["Technical", "Business"] }, seatsLeft: { $gt: 0 } },
        { _id: 0 },
      )
      .sort({ fee: 1 })
      .toArray(),
  );

  print("Q8: Increase Cultural event fees by 25");
  printjson(
    events.updateMany(
      { category: "Cultural" },
      { $inc: { fee: 25 } },
    ),
  );
  print("Q8: Add featured tag to event ID 1 without duplicates");
  printjson(
    events.updateOne(
      { id: 1 },
      { $addToSet: { tags: "featured" } },
    ),
  );

  print("Q9: Bulk write end-of-day updates");
  printjson(
    events.bulkWrite([
      {
        insertOne: {
          document: {
            id: 8,
            name: "Poster Making",
            club: "Art Club",
            category: "Cultural",
            fee: 80,
            seatsLeft: 25,
          },
        },
      },
      {
        updateOne: {
          filter: { id: 4 },
          update: { $inc: { seatsLeft: -5 } },
        },
      },
      {
        updateOne: {
          filter: { id: 12 },
          update: { $set: { fee: 120 } },
          upsert: true,
        },
      },
      {
        deleteMany: {
          filter: { seatsLeft: 0 },
        },
      },
    ]),
  );
  print("Q9: Events after bulk write");
  printjson(events.find({}, { _id: 0 }).sort({ id: 1 }).toArray());
})();
