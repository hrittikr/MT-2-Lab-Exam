// Run once in mongosh against an empty eventsDB.events collection.
// Replace the six example seed records with the Set G PDF records.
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
      {
        id: 4,
        name: "AI for Everyone",
        club: "Innovation Club",
        category: "Technical",
        fee: 250,
        seatsLeft: 15,
      },
      {
        id: 5,
        name: "Business Strategy",
        club: "Commerce Club",
        category: "Business",
        fee: 300,
        seatsLeft: 0,
      },
      {
        id: 6,
        name: "Folk Dance",
        club: "Cultural Club",
        category: "Cultural",
        fee: 80,
        seatsLeft: 12,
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
  print("Q5: Technical events");
  printjson(events.find({ category: "Technical" }).toArray());

  print("Q6: Events with fee between 100 and 250");
  printjson(
    events
      .find({ fee: { $gt: 100, $lt: 250 } }, { _id: 0, name: 1, fee: 1 })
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
  print("Q8: Add featured tag to event ID 1");
  printjson(
    events.updateOne(
      { id: 1 },
      { $addToSet: { tags: "featured" } },
    ),
  );
  print("Q8: Verify updates");
  printjson(
    events.find(
      { $or: [{ category: "Cultural" }, { id: 1 }] },
      { _id: 0 },
    ).toArray(),
  );

  print("Q9: Bulk write");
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
          update: {
            $setOnInsert: {
              id: 12,
              name: "Business Networking",
              club: "Commerce Club",
              category: "Business",
              fee: 120,
              seatsLeft: 10,
            },
          },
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
